import pandas as pd
import random

random.seed(42)

locations = ["Akola", "Amravati", "Nagpur", "Pune"]

records = []

for i in range(1, 121):
    cleanliness = random.randint(35, 100)
    odor = random.randint(1, 10)
    waste = random.randint(5, 100)
    complaints = random.randint(0, 20)
    footfall = random.randint(100, 1500)
    hours = random.randint(1, 72)

    # Synthetic rule for creating target labels.
    risk_score = 0

    if cleanliness < 60:
        risk_score += 2
    elif cleanliness < 75:
        risk_score += 1

    if odor >= 7:
        risk_score += 2
    elif odor >= 5:
        risk_score += 1

    if waste >= 70:
        risk_score += 2
    elif waste >= 40:
        risk_score += 1

    if complaints >= 12:
        risk_score += 2
    elif complaints >= 6:
        risk_score += 1

    if hours >= 48:
        risk_score += 2
    elif hours >= 24:
        risk_score += 1

    if risk_score >= 6:
        hygiene_risk = "High"
    elif risk_score >= 3:
        hygiene_risk = "Medium"
    else:
        hygiene_risk = "Low"

    records.append({
        "facility_id": f"F{i:03}",
        "location": random.choice(locations),
        "cleanliness_score": cleanliness,
        "odor_score": odor,
        "waste_level": waste,
        "complaints": complaints,
        "footfall": footfall,
        "hours_since_cleaning": hours,
        "hygiene_risk": hygiene_risk
    })

df = pd.DataFrame(records)

df.to_csv("day-04/dataset/facilities.csv", index=False)

print("Dataset created successfully!")
print("Total records:", len(df))
print("\nRisk distribution:")
print(df["hygiene_risk"].value_counts())
print("\nDataset preview:")
print(df.head())
