
import pandas as pd
import joblib

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

test_data = pd.read_csv("day-04/dataset/test.csv")

features = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

X_test = test_data[features]
y_test = test_data["hygiene_risk"]

models = {
    "Logistic Regression": joblib.load(
        "day-04/models/logistic_model.pkl"
    ),
    "Random Forest": joblib.load(
        "day-04/models/random_forest_model.pkl"
    )
}

results = []

for name, model in models.items():

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)
    precision = precision_score(
        y_test, predictions,
        average="weighted",
        zero_division=0
    )
    recall = recall_score(
        y_test, predictions,
        average="weighted",
        zero_division=0
    )
    f1 = f1_score(
        y_test, predictions,
        average="weighted",
        zero_division=0
    )

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1
    })

    print("\n------------------------------")
    print("Model:", name)
    print("------------------------------")

    print("Accuracy:", round(accuracy, 3))
    print("Precision:", round(precision, 3))
    print("Recall:", round(recall, 3))
    print("F1 Score:", round(f1, 3))

    print("\nClassification Report:")
    print(classification_report(
        y_test,
        predictions,
        zero_division=0
    ))

    print("Confusion Matrix:")
    print(confusion_matrix(
        y_test,
        predictions,
        labels=["Low", "Medium", "High"]
    ))

# Save comparison
results_df = pd.DataFrame(results)
results_df.to_csv(
    "day-04/evaluation/model_comparison.csv",
    index=False
)

# Select best model using weighted F1 score
best_model_name = results_df.loc[
    results_df["F1 Score"].idxmax(), "Model"
]

if best_model_name == "Logistic Regression":
    best_model = models["Logistic Regression"]
else:
    best_model = models["Random Forest"]

joblib.dump(
    best_model,
    "day-04/models/best_model.pkl"
)

print("\nModel comparison:")
print(results_df.to_string(index=False))
print("\nSelected model:", best_model_name)
print("Best model saved successfully!")
