# DAY 3 - FACILITY DATA ANALYSIS
# NumPy and Pandas

import pandas as pd
import numpy as np
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_FILE = BASE_DIR / "dataset" / "cleaned_facilities.csv"


def load_data():
    try:
        df = pd.read_csv(DATA_FILE)
        return df

    except FileNotFoundError:
        print("Cleaned dataset not found.")
        print("Run clean_data.py first.")
        return None


def basic_statistics(df):
    print("\n========== BASIC STATISTICS ==========")

    print("Total facilities:", len(df))
    print("Unique locations:", df["location"].nunique())

    print("\nNumerical summary:")
    print(df.describe().round(2))

    scores = df["cleanliness_score"].to_numpy()

    print("\n========== NUMPY OPERATIONS ==========")

    print("Array:", scores)
    print("Array dimensions:", scores.ndim)
    print("Array shape:", scores.shape)
    print("First five values:", scores[:5])
    print("Average cleanliness:", np.mean(scores))
    print("Maximum cleanliness:", np.max(scores))
    print("Minimum cleanliness:", np.min(scores))
    print("Standard deviation:", np.std(scores))


def location_statistics(df):
    print("\n========== LOCATION-WISE STATISTICS ==========")

    result = df.groupby("location").agg(
        facility_count=("facility_id", "count"),
        average_cleanliness=("cleanliness_score", "mean"),
        average_odor=("odor_score", "mean"),
        total_complaints=("complaints", "sum"),
        average_footfall=("footfall", "mean")
    )

    print(result.round(2))


def water_statistics(df):
    print("\n========== WATER AVAILABILITY ==========")

    result = df.groupby("water_availability").agg(
        facility_count=("facility_id", "count"),
        average_cleanliness=("cleanliness_score", "mean"),
        total_complaints=("complaints", "sum")
    )

    print(result.round(2))


def identify_insights(df):
    print("\n========== KEY INSIGHTS ==========")

    # Insight 1: Location with lowest cleanliness
    cleanliness = df.groupby("location")[
        "cleanliness_score"
    ].mean()

    lowest_location = cleanliness.idxmin()

    print(
        "1. Lowest average cleanliness:",
        lowest_location,
        round(cleanliness.min(), 2)
    )

    # Insight 2: Location with most complaints
    complaints = df.groupby("location")["complaints"].sum()

    highest_complaints = complaints.idxmax()

    print(
        "2. Highest total complaints:",
        highest_complaints,
        int(complaints.max())
    )

    # Insight 3: Water availability comparison
    water_comparison = df.groupby("water_availability")[
        "cleanliness_score"
    ].mean()

    print("3. Average cleanliness by water availability:")
    print(water_comparison.round(2))

    # Additional insight: Footfall and complaints correlation
    correlation = df["footfall"].corr(df["complaints"])

    print(
        "4. Footfall and complaints correlation:",
        round(correlation, 3)
    )


def main():
    df = load_data()

    if df is None or df.empty:
        return

    basic_statistics(df)
    location_statistics(df)
    water_statistics(df)
    identify_insights(df)


if __name__ == "__main__":
    main()
 