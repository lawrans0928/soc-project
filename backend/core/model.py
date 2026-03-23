import joblib
import os

class AnomalyModel:
    def __init__(self):
        model_path = os.path.join("..", "ml-model", "model.pkl")

        if os.path.exists(model_path):
            self.model = joblib.load(model_path)
            print("✅ ML Model Loaded")
        else:
            self.model = None
            print("⚠️ No trained model found, using fallback")

    def predict(self, vec):
        if self.model:
            result = self.model.predict([vec])[0]

            # IsolationForest:
            # -1 = anomaly, 1 = normal
            print("🧠 ML INPUT:", vec, "→", result)
            return "anomaly" if result == -1 else "normal"

        # fallback
        return "normal"