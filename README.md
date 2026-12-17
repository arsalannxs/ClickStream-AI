# ClickStream AI — E-Commerce Next-Action & Drop-Off Predictor

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-2.x-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**ClickStream AI** is a real-time, full-stack e-commerce retention engine that predicts a shopper's next click and intercepts cart abandonment **before** the user leaves the store.

Just like next-word prediction in NLP models sequences of text tokens, ClickStream AI feeds live user session events (`session_start` → `view_product` → `check_reviews` → `add_to_cart` → `view_shipping`) into a **2-Layer PyTorch LSTM**. When the predicted drop-off probability $P(\text{exit})$ crosses the **35% threshold** with active items in the cart, the platform automatically triggers a targeted **`SAVE15` (15% OFF + Free Shipping)** retention popup over the storefront while keeping the ML telemetry panel live.

---

## Key Features

* **Split-Screen Live Demo:**
  * **Left Pane — NovaKart Storefront:** A minimalist Obsidian, Warm Stone, and Emerald mini e-commerce store featuring product browsing, search, price filtering, wishlist, reviews/specs tabs, shipping & return drawers, cart, coupon box, and simulated checkout.
  * **Right Pane — Live ML Telemetry Dashboard:** Real-time inference latency badge, $P(\text{exit})$ drop-off risk gauge with a visible `35%` intervention marker, live action sequence trail, Top-5 next-click probability bars, and a 3-step predicted path rollout.
* **Action-Sequence PyTorch LSTM (`ClickStreamLSTM`):** Trained on balanced shopping journeys covering happy checkouts, hesitation/abandonment paths (`view_shipping → exit`, `remove_from_cart → exit`), coupon recovery paths (`apply_coupon → start_checkout`), and early browse exits.
* **Guardrailed Auto-Retention Popup:** Automatically triggers the `SAVE15` discount overlay scoped to the store pane only when `P(exit) >= 35%`, `cart_count > 0`, and no coupon has been applied yet—avoiding spam for casual browsers.
* **Hybrid Product Media System:** Renders custom studio-shaded SVG product illustrations out of the box and seamlessly switches to real photography if you drop `headphones.jpg`, `keyboard.jpg`, `smartwatch.jpg`, and `shoes.jpg` into `frontend/public/images/`.
* **One-Click Presentation Shortcuts:** Built-in header buttons (**Demo: Drop-Off Spike**, **Demo: Checkout Path**, and **Reset**) let you demonstrate high-risk interception and recovery trajectories instantly.

---

## System Architecture

```mermaid
flowchart LR
    A[NovaKart Storefront UI] -->|Click Event Stream + Cart State| B[FastAPI Inference Server]
    B --> C[Action Tokenizer & Padding Window]
    C --> D[2-Layer PyTorch LSTM]
    D -->|Softmax Over 18 Action Tokens| E[Risk & Guardrail Engine]
    E -->|Top-5 Actions + 3-Step Lookahead + P_exit| F[Live ML Telemetry Dashboard]
    E -->|P_exit >= 35% & Cart > 0 & No Coupon| G[Auto-Triggered SAVE15 Popup]
    G -->|Apply SAVE15 -> append apply_coupon| A
```

### How It Works Under the Hood
1. **Tokenized Event Vocabulary:** Reserves indices `0–2` for `<PAD>`, `<UNK>`, and `<EOS>`, followed by 18 storefront action tokens (`session_start`, `browse_home`, `search_product`, `filter_price`, `view_product`, `view_gallery`, `check_reviews`, `compare_specs`, `add_to_wishlist`, `add_to_cart`, `view_cart`, `remove_from_cart`, `view_shipping`, `check_return_policy`, `apply_coupon`, `start_checkout`, `complete_purchase`, `exit`).
2. **Sliding Context Window:** Every incoming click sequence is truncated/left-padded to `MAX_SEQ_LEN = 10` and evaluated in `model.eval()` + `torch.no_grad()` mode using a lightweight 2-layer LSTM (`embed_dim=32`, `hidden_dim=64`, `dropout=0.15`).
3. **3-Step Greedy Rollout & Masking:** Special tokens (`<PAD>`, `<UNK>`, `session_start`) are masked prior to softmax scoring. Terminal states (`exit`, `complete_purchase`) halt rollout cleanly, while the `35.0%` drop-off threshold governs automated intervention.
4. **Live Recovery Dynamics:** Risk levels map dynamically to `LOW` (`< 28%`), `WARNING` (`28%–49.9%`), and `CRITICAL` (`>= 50%`). Applying `SAVE15` appends `apply_coupon` to the session sequence, shifting the LSTM hidden state from abandonment trajectories back toward `start_checkout → complete_purchase`.

---

## Project Structure

```text
clickstream-ai/
├── backend/
│   ├── data/
│   │   └── clickstream_corpus.json   # 39 balanced checkout, abandonment & recovery trajectories
│   ├── saved_models/                 # Generated automatically after running train.py
│   │   ├── clickstream_lstm.pth      # Trained PyTorch LSTM weights & sequence config
│   │   └── vocab.json                # Action-to-index and index-to-action mappings
│   ├── main.py                       # FastAPI server, product catalog & LSTM inference API
│   ├── requirements.txt              # Python dependencies
│   └── train.py                      # Sequence prep, LSTM training & recovery sanity check
├── frontend/
│   ├── public/
│   │   └── images/                   # Optional real photos (headphones/keyboard/smartwatch/shoes .jpg)
│   ├── src/
│   │   ├── App.jsx                   # Split-screen NovaKart store, SVG fallbacks & ML telemetry
│   │   ├── index.css                 # Tailwind CSS directives
│   │   └── main.jsx                  # React entry point
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
* **Python** 3.10 or higher
* **Node.js** 18+ and **npm**

### 1. Clone the Repository
```bash
git clone [https://github.com/arsalannxs/ClickStream-AI.git](https://github.com/arsalannxs/ClickStream-AI.git)
cd ClickStream-AI
```

### 2. Backend Setup & Model Training
Open a terminal and run:

```bash
cd backend
python -m venv venv

# Activate virtual environment:
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# Mac / Linux:
source venv/bin/activate

# Install dependencies and train the LSTM model:
pip install -r requirements.txt
python train.py

# Start the FastAPI server:
uvicorn main:app --reload --port 8000
```
*After training, `train.py` prints a built-in sanity check comparing `P(exit)` and `P(start_checkout)` right after `view_shipping` vs. after `apply_coupon`. The API runs at `http://127.0.0.1:8000` (Swagger docs at `http://127.0.0.1:8000/docs`).*

### 3. Frontend Setup
Open a second terminal window and run:

```bash
cd frontend
npm install
npm run dev
```
*Open `http://localhost:5173` in your browser.*

### 4. Optional: Use Custom Product Photos
To override the built-in studio SVG illustrations, place these four files inside `frontend/public/images/`:
* `headphones.jpg`
* `keyboard.jpg`
* `smartwatch.jpg`
* `shoes.jpg`

---

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Returns the storefront catalog with pricing, specs, reviews, shipping fees, and theme metadata. |
| `POST` | `/api/predict` | Computes Top-5 next-action probabilities, $P(\text{exit})$ risk level, 3-step predicted path, and retention popup trigger status. |

**Sample `POST /api/predict` Request:**
```json
{
  "events": [
    "session_start",
    "browse_home",
    "view_product",
    "check_reviews",
    "add_to_cart",
    "view_cart",
    "view_shipping"
  ],
  "cart_count": 1,
  "coupon_applied": false
}
```

**Sample Response:**
```json
{
  "session_ended": false,
  "last_action": "view_shipping",
  "dropoff_risk": 62.4,
  "risk_level": "CRITICAL",
  "threshold": 35.0,
  "top_predictions": [
    { "action": "exit", "probability": 62.4 },
    { "action": "apply_coupon", "probability": 24.8 },
    { "action": "check_return_policy", "probability": 8.9 },
    { "action": "remove_from_cart", "probability": 2.4 },
    { "action": "start_checkout", "probability": 1.5 }
  ],
  "predicted_path": ["exit"],
  "trigger_discount": true,
  "discount_code": "SAVE15",
  "latency_ms": 8.42
}
```
*(Representative output structure; exact softmax probabilities vary slightly across training runs.)*

---

## Future Improvements

* **Real-World Clickstream Datasets:** Train on large-scale e-commerce session logs such as **Retailrocket**, **Yoochoose**, or **GA4 BigQuery** exports with time-delta features (dwell time between clicks).
* **Dynamic Margin-Aware Offers:** Replace the flat `SAVE15` coupon with tiered incentives (e.g., free shipping vs. 5%/10%/15% off) scaled by cart value and predicted churn probability.
* **Event Streaming & Persistence:** Pipe live frontend events through **Redis Streams** or **Kafka** into a PostgreSQL analytics store to track A/B conversion lift over time.

---

## Author

**Arsalan** — [GitHub (@arsalannxs)](https://github.com/arsalannxs)