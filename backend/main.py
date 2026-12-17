import json
import time
import torch
import torch.nn as nn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ClickStream AI — Next-Action & Drop-Off Predictor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

EOS_IDX = 2
DROP_OFF_THRESHOLD = 35.0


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


with open("saved_models/vocab.json", "r", encoding="utf-8") as f:
    vocab_data = json.load(f)
    word_to_idx = vocab_data["word_to_idx"]
    idx_to_word = {int(k): v for k, v in vocab_data["idx_to_word"].items()}

checkpoint = torch.load(
    "saved_models/clickstream_lstm.pth",
    map_location="cpu",
    weights_only=True,
)
MAX_SEQ_LEN = checkpoint["max_seq_len"]
model = ClickStreamLSTM(vocab_size=checkpoint["vocab_size"])
model.load_state_dict(checkpoint["model_state"])
model.eval()

EXIT_IDX = word_to_idx["exit"]
START_IDX = word_to_idx["session_start"]

SAMPLE_PRODUCTS = [
    {
        "id": "prod-1",
        "name": "AeroPods Pro ANC Headphones",
        "category": "Audio",
        "badge": "Bestseller",
        "price": 7499,
        "mrp": 11999,
        "rating": 4.6,
        "reviews_count": 1284,
        "icon": "headphones",
        "theme": "audio",
        "image": "/images/headphones.jpg",
        "shipping_fee": 199,
        "delivery_eta": "3-5 business days (Standard)",
        "return_policy": "7-day replacement only (non-refundable after seal break).",
        "specs": {
            "Battery Life": "42 hrs (ANC On)",
            "Driver": "40mm Titanium",
            "Connectivity": "Bluetooth 5.4 + Aux",
            "Weight": "248g",
        },
        "reviews": [
            {"user": "Rohan K.", "rating": 5, "comment": "Bass and noise cancellation are genuinely flagship-level."},
            {"user": "Sneha M.", "rating": 4, "comment": "Comfortable for long coding sessions, shipping took 4 days."},
        ],
    },
    {
        "id": "prod-2",
        "name": "KeyCraft 75% Mechanical Keyboard",
        "category": "Peripherals",
        "badge": "Top Rated",
        "price": 4599,
        "mrp": 6499,
        "rating": 4.8,
        "reviews_count": 842,
        "icon": "keyboard",
        "theme": "peripherals",
        "image": "/images/keyboard.jpg",
        "shipping_fee": 149,
        "delivery_eta": "2-4 business days",
        "return_policy": "10-day easy return & swap for switch variants.",
        "specs": {
            "Switches": "Gateron Brown Tactile",
            "Layout": "75% Hot-Swappable",
            "Backlight": "Per-Key RGB",
            "Frame": "CNC Aluminum",
        },
        "reviews": [
            {"user": "Aman S.", "rating": 5, "comment": "Typing feel is ultra-crisp, zero wobble on spacebar."},
            {"user": "Priya D.", "rating": 5, "comment": "Great desk footprint and wireless latency is negligible."},
        ],
    },
    {
        "id": "prod-3",
        "name": "PulseFit AMOLED Smartwatch",
        "category": "Wearables",
        "badge": "New Drop",
        "price": 5999,
        "mrp": 8999,
        "rating": 4.4,
        "reviews_count": 2110,
        "icon": "watch",
        "theme": "wearables",
        "image": "/images/smartwatch.jpg",
        "shipping_fee": 199,
        "delivery_eta": "3-5 business days",
        "return_policy": "7-day return policy if unused with tags intact.",
        "specs": {
            "Display": "1.96\" AMOLED Always-On",
            "Water Resistance": "5 ATM Swimproof",
            "Sensors": "SpO2, HR, Sleep, GPS",
            "Battery": "Up to 10 days",
        },
        "reviews": [
            {"user": "Vikram J.", "rating": 4, "comment": "Super bright screen outdoors, GPS locks fast."},
            {"user": "Neha P.", "rating": 4, "comment": "Delivery charge felt a bit high, otherwise great watch."},
        ],
    },
    {
        "id": "prod-4",
        "name": "StrideX Carbon Running Shoes",
        "category": "Footwear",
        "badge": "Lightweight",
        "price": 3899,
        "mrp": 5499,
        "rating": 4.5,
        "reviews_count": 695,
        "icon": "footprints",
        "theme": "footwear",
        "image": "/images/shoes.jpg",
        "shipping_fee": 149,
        "delivery_eta": "4-6 business days",
        "return_policy": "14-day size exchange available.",
        "specs": {
            "Midsole": "Dual-Density Nitrogen Foam",
            "Upper": "Breathable Knit Mesh",
            "Drop": "8mm Heel-to-Toe",
            "Weight": "222g (UK 8)",
        },
        "reviews": [
            {"user": "Kabir R.", "rating": 5, "comment": "Lightweight cushion feels awesome on 10K morning runs."},
            {"user": "Meera T.", "rating": 4, "comment": "True to size, neat grip on wet pavement."},
        ],
    },
]


class PredictRequest(BaseModel):
    events: list[str]
    cart_count: int = 0
    coupon_applied: bool = False


def get_action_probs(token_ids: list[int], mask_eos: bool = True):
    context = token_ids[-MAX_SEQ_LEN:]
    padded = [0] * (MAX_SEQ_LEN - len(context)) + context
    x = torch.tensor([padded], dtype=torch.long)
    with torch.no_grad():
        logits = model(x)[0]
        logits[0:2] = -1e9  # Mask <PAD>, <UNK>
        if mask_eos:
            logits[EOS_IDX] = -1e9
        logits[START_IDX] = -1e9
        probs = torch.softmax(logits, dim=-1)
    return probs


@app.get("/api/products")
def get_products():
    return {"products": SAMPLE_PRODUCTS}


@app.post("/api/predict")
def predict_next_action(req: PredictRequest):
    start_time = time.perf_counter()

    events = req.events if req.events else ["session_start"]
    last_action = events[-1]

    if last_action in ("complete_purchase", "exit"):
        latency_ms = round((time.perf_counter() - start_time) * 1000, 2)
        is_exit = last_action == "exit"
        return {
            "session_ended": True,
            "last_action": last_action,
            "dropoff_risk": 100.0 if is_exit else 0.0,
            "risk_level": "CRITICAL" if is_exit else "LOW",
            "top_predictions": [],
            "predicted_path": [],
            "trigger_discount": False,
            "discount_code": "SAVE15",
            "latency_ms": latency_ms,
        }

    token_ids = [word_to_idx.get(act, 1) for act in events]
    probs = get_action_probs(token_ids, mask_eos=True)

    candidates = []
    for idx in range(3, len(idx_to_word)):
        if idx == START_IDX:
            continue
        action_name = idx_to_word[idx]
        candidates.append((action_name, float(probs[idx]) * 100))

    candidates.sort(key=lambda x: x[1], reverse=True)
    top_5 = [{"action": a, "probability": round(p, 1)} for a, p in candidates[:5]]

    dropoff_risk = round(float(probs[EXIT_IDX]) * 100, 1)
    if dropoff_risk >= 50.0:
        risk_level = "CRITICAL"
    elif dropoff_risk >= 28.0:
        risk_level = "WARNING"
    else:
        risk_level = "LOW"

    predicted_path = []
    sim_ids = list(token_ids)
    for _ in range(3):
        next_probs = get_action_probs(sim_ids, mask_eos=False)
        next_idx = int(torch.argmax(next_probs).item())
        if next_idx == EOS_IDX:
            break
        next_act = idx_to_word[next_idx]
        predicted_path.append(next_act)
        sim_ids.append(next_idx)
        if next_act in ("exit", "complete_purchase"):
            break

    trigger_discount = (
        dropoff_risk >= DROP_OFF_THRESHOLD
        and req.cart_count > 0
        and not req.coupon_applied
    )

    latency_ms = round((time.perf_counter() - start_time) * 1000, 2)

    return {
        "session_ended": False,
        "last_action": last_action,
        "dropoff_risk": dropoff_risk,
        "risk_level": risk_level,
        "threshold": DROP_OFF_THRESHOLD,
        "top_predictions": top_5,
        "predicted_path": predicted_path,
        "trigger_discount": trigger_discount,
        "discount_code": "SAVE15",
        "latency_ms": latency_ms,
    }