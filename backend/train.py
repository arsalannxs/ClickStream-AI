import json
import os
import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader

os.makedirs("saved_models", exist_ok=True)


class ClickStreamLSTM(nn.Module):
    def __init__(self, vocab_size: int, embed_dim: int = 32, hidden_dim: int = 64):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.lstm = nn.LSTM(
            embed_dim,
            hidden_dim,
            num_layers=2,
            batch_first=True,
            dropout=0.15,
        )
        self.fc = nn.Linear(hidden_dim, vocab_size)

    def forward(self, x):
        embedded = self.embedding(x)
        lstm_out, _ = self.lstm(embedded)
        return self.fc(lstm_out[:, -1, :])


def train():
    with open("data/clickstream_corpus.json", "r", encoding="utf-8") as f:
        corpus = json.load(f)

    # Reserved special tokens: 0=<PAD>, 1=<UNK>, 2=<EOS>
    special_tokens = ["<PAD>", "<UNK>", "<EOS>"]
    vocab = {tok: idx for idx, tok in enumerate(special_tokens)}

    tokenized_sequences = []
    for seq in corpus["sequences"]:
        for action in seq:
            if action not in vocab:
                vocab[action] = len(vocab)
        tokenized_sequences.append(seq + ["<EOS>"])

    idx_to_word = {idx: word for word, idx in vocab.items()}

    MAX_SEQ_LEN = 10
    X_data, y_data = [], []

    for seq in tokenized_sequences:
        token_ids = [vocab[a] for a in seq]
        for i in range(1, len(token_ids)):
            context = token_ids[max(0, i - MAX_SEQ_LEN):i]
            target = token_ids[i]
            padded = [0] * (MAX_SEQ_LEN - len(context)) + context
            X_data.append(padded)
            y_data.append(target)

    X_tensor = torch.tensor(X_data, dtype=torch.long)
    y_tensor = torch.tensor(y_data, dtype=torch.long)

    loader = DataLoader(TensorDataset(X_tensor, y_tensor), batch_size=16, shuffle=True)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = ClickStreamLSTM(vocab_size=len(vocab), embed_dim=32, hidden_dim=64).to(device)
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.005)

    model.train()
    for epoch in range(200):
        total_loss = 0.0
        for batch_x, batch_y in loader:
            batch_x, batch_y = batch_x.to(device), batch_y.to(device)
            optimizer.zero_grad()
            logits = model(batch_x)
            loss = criterion(logits, batch_y)
            loss.backward()
            optimizer.step()
            total_loss += loss.item()

        if (epoch + 1) % 50 == 0:
            print(f"Epoch [{epoch+1}/200] - Loss: {total_loss / len(loader):.4f}")

    torch.save(
        {
            "model_state": model.state_dict(),
            "vocab_size": len(vocab),
            "max_seq_len": MAX_SEQ_LEN,
        },
        "saved_models/clickstream_lstm.pth",
    )

    with open("saved_models/vocab.json", "w", encoding="utf-8") as f:
        json.dump({"word_to_idx": vocab, "idx_to_word": idx_to_word}, f, indent=2)

    print(f"\nClickStream LSTM saved! Total action tokens: {len(vocab)}")

    # Sanity check: exit probability before vs. after applying coupon
    model.eval()
    exit_id = vocab["exit"]
    checkout_id = vocab["start_checkout"]
    for label, sample in [
        ("After view_shipping (HIGH RISK)", ["session_start", "browse_home", "view_product", "add_to_cart", "view_cart", "view_shipping"]),
        ("After apply_coupon  (RECOVERED)", ["session_start", "browse_home", "view_product", "add_to_cart", "view_cart", "view_shipping", "apply_coupon"]),
    ]:
        ids = [vocab[a] for a in sample][-MAX_SEQ_LEN:]
        padded = [0] * (MAX_SEQ_LEN - len(ids)) + ids
        with torch.no_grad():
            logits = model(torch.tensor([padded], dtype=torch.long).to(device))[0]
            logits[0:3] = -1e9
            probs = torch.softmax(logits, dim=-1)
        print(f"  {label} -> P(exit)={probs[exit_id]*100:.1f}%, P(start_checkout)={probs[checkout_id]*100:.1f}%")


if __name__ == "__main__":
    train()