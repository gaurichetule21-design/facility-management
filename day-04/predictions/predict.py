
import pandas as pd
import joblib

model = joblib.load("day-04/models/best_model.pkl")

new_facility = pd.DataFrame([{
    "cleanliness_score": 55,
    "odor_score": 8,
    "waste_level": 85,
    "complaints": 15,
    "footfall": 900,
    "hours_since_cleaning": 50
}])

prediction = model.predict(new_facility)[0]

print("Facility Hygiene Risk Prediction:", prediction)

# Save prediction
new_facility["predicted_hygiene_risk"] = prediction

new_facility.to_csv(
    "day-04/predictions/predictions.csv",
    index=False
)

print("Prediction saved successfully!")
