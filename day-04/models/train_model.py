
import pandas as pd
import joblib

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

train_data = pd.read_csv("day-04/dataset/train.csv")

features = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

X_train = train_data[features]
y_train = train_data["hygiene_risk"]

# Model 1: Logistic Regression
logistic_model = Pipeline([
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=1000))
])

logistic_model.fit(X_train, y_train)

# Model 2: Random Forest
random_forest_model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

random_forest_model.fit(X_train, y_train)

# Save both models
joblib.dump(
    logistic_model,
    "day-04/models/logistic_model.pkl"
)

joblib.dump(
    random_forest_model,
    "day-04/models/random_forest_model.pkl"
)

print("Both models trained successfully!")
print("Logistic Regression model saved.")
print("Random Forest model saved.")
