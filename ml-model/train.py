import pandas as pd
from sklearn.ensemble import IsolationForest
import joblib

# 🔥 LOAD DATASET
df = pd.read_csv("dataset.csv")

# Expected columns:
# pps, avg_size, entropy, connections

X = df[["pps", "avg_size", "entropy", "connections"]]

# 🔥 MODEL
model = IsolationForest(
    n_estimators=100,
    contamination=0.1,
    random_state=42
)

model.fit(X)

# 🔥 SAVE MODEL
joblib.dump(model, "model.pkl")

print("✅ Model trained and saved as model.pkl")