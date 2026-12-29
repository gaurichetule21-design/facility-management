# DAY 3 - FACILITY DATA CLEANING
# Libraries: Pandas and NumPy
import pandas as pd
import numpy as np
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

INPUT_FILE = BASE_DIR / "dataset" / "facilities.csv"
OUTPUT_FILE = BASE_DIR / "dataset" / "cleaned_facilities.csv"


def load_data():
    """Read facility data from CSV."""

    try:
        df = pd.read_csv(INPUT_FILE)

        if df.empty:
            raise ValueError("Dataset is empty.")

        print("\nDataset loaded successfully!")
        return df

    except FileNotFoundError:
        print("Error: Dataset file not found.")
        return None

    except (ValueError, pd.errors.ParserError) as error:
        print("Error reading dataset:", error)
        return None


def inspect_data(df):
    """Inspect the dataset before cleaning."""

    print("\n========== ORIGINAL DATA ==========")

    print("\nFirst five records:")
    print(df.head())

    print("\nDataset shape:")
    print(df.shape)

    print("\nData types:")
    print(df.dtypes)

    print("\nMissing values:")
    print(df.isnull().sum())

    print("\nDuplicate records:")
    print(df.duplicated().sum())


def clean_data(df):
    """Clean missing, duplicate and invalid data."""

    print("\n========== DATA CLEANING ==========")

    original_count = len(df)

    # Remove exact duplicate rows
    duplicate_count = df.duplicated().sum()
    df = df.drop_duplicates().copy()

    print("Duplicate rows removed:", duplicate_count)

    # Convert numeric columns safely
    numeric_columns = [
        "cleanliness_score",
        "odor_score",
        "waste_level",
        "footfall",
        "complaints"
    ]

    for column in numeric_columns:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    # Convert inspection date
    df["inspection_date"] = pd.to_datetime(
        df["inspection_date"],
        errors="coerce"
    )

    # Identify invalid values
    invalid_cleanliness = (
        (df["cleanliness_score"] < 0)
        | (df["cleanliness_score"] > 100)
    )

    invalid_odor = (
        (df["odor_score"] < 0)
        | (df["odor_score"] > 10)
    )

    invalid_waste = df["waste_level"] < 0
    invalid_footfall = df["footfall"] < 0
    invalid_complaints = df["complaints"] < 0

    invalid_dates = df["inspection_date"].isna()

    invalid_rows = (
        invalid_cleanliness
        | invalid_odor
        | invalid_waste
        | invalid_footfall
        | invalid_complaints
        | invalid_dates
    )

    print("Invalid records detected:", invalid_rows.sum())

    # Remove invalid rows
    df = df.loc[~invalid_rows].copy()

    # Handle missing values in numeric columns
    for column in numeric_columns:
        if df[column].isnull().any():
            median_value = df[column].median()
            df[column] = df[column].fillna(median_value)

    # Handle missing categorical values
    df["location"] = df["location"].fillna("Unknown")

    df["water_availability"] = (
        df["water_availability"]
        .fillna("Unknown")
        .astype(str)
        .str.strip()
        .str.title()
    )

    # Standardize text
    df["location"] = (
        df["location"].astype(str).str.strip().str.title()
    )

    df["facility_id"] = (
        df["facility_id"].astype(str).str.strip().str.upper()
    )

    # Identify outliers using the IQR method
    print("\nOutlier detection using IQR:")

    for column in ["cleanliness_score", "footfall", "waste_level"]:
        q1 = df[column].quantile(0.25)
        q3 = df[column].quantile(0.75)

        iqr = q3 - q1

        lower_limit = q1 - 1.5 * iqr
        upper_limit = q3 + 1.5 * iqr

        outliers = df[
            (df[column] < lower_limit)
            | (df[column] > upper_limit)
        ]

        print(f"{column}: {len(outliers)} outlier(s)")

    # Sort data
    df = df.sort_values(
        by="inspection_date"
    ).reset_index(drop=True)

    # Save cleaned dataset
    df.to_csv(OUTPUT_FILE, index=False)

    print("\nOriginal records:", original_count)
    print("Cleaned records:", len(df))
    print("Records removed:", original_count - len(df))
    print("Remaining missing values:")
    print(df.isnull().sum())

    print("\nCleaned dataset saved to:")
    print(OUTPUT_FILE)

    return df


def main():
    df = load_data()

    if df is None:
        return

    inspect_data(df)
    clean_data(df)


if __name__ == "__main__":
    main()
