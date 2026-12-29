
import pandas as pd
from sklearn.model_selection import train_test_split

INPUT_FILE = "day-04/dataset/facilities.csv"
OUTPUT_FILE = "day-04/dataset/cleaned_facilities.csv"

df = pd.read_csv(INPUT_FILE)

print("Original dataset shape:", df.shape)
print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate rows:", df.duplicated().sum())

# Remove duplicate records
df = df.drop_duplicates()

# Remove rows with missing values
df = df.dropna()

# Validate numerical values
df = df[
    (df["cleanliness_score"].between(0, 100)) &
    (df["odor_score"].between(0, 10)) &
    (df["waste_level"] >= 0) &
    (df["complaints"] >= 0) &
    (df["footfall"] >= 0) &
    (df["hours_since_cleaning"] >= 0)
]

df.to_csv(OUTPUT_FILE, index=False)

print("\nCleaned dataset saved!")
print("Cleaned dataset shape:", df.shape)

# Select features and target
features = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

X = df[features]
y = df["hygiene_risk"]

# Split before model training
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Save split datasets
train_data = X_train.copy()
train_data["hygiene_risk"] = y_train
train_data.to_csv("day-04/dataset/train.csv", index=False)

test_data = X_test.copy()
test_data["hygiene_risk"] = y_test
test_data.to_csv("day-04/dataset/test.csv", index=False)

print("\nTraining records:", len(X_train))
print("Testing records:", len(X_test))
print("Preprocessing completed!")
