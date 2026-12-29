# DAY 3 - FACILITY DATA VISUALIZATION
# Matplotlib and Pandas

import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_FILE = BASE_DIR / "dataset" / "cleaned_facilities.csv"
OUTPUT_DIR = BASE_DIR / "visualizations"


def load_data():
    try:
        return pd.read_csv(DATA_FILE)

    except FileNotFoundError:
        print("Cleaned dataset not found. Run cleaning first.")
        return None


def create_visualizations(df):

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    # CHART 1: Average cleanliness by location
    cleanliness = df.groupby("location")[
        "cleanliness_score"
    ].mean()

    plt.figure(figsize=(9, 5))
    cleanliness.plot(kind="bar")

    plt.title("Average Cleanliness Score by Location")
    plt.xlabel("Location")
    plt.ylabel("Average Cleanliness Score")
    plt.xticks(rotation=0)
    plt.tight_layout()

    plt.savefig(OUTPUT_DIR / "01_cleanliness_by_location.png")
    plt.close()

    # CHART 2: Total complaints by location
    complaints = df.groupby("location")["complaints"].sum()

    plt.figure(figsize=(9, 5))
    complaints.plot(kind="bar")

    plt.title("Total Complaints by Location")
    plt.xlabel("Location")
    plt.ylabel("Total Complaints")
    plt.xticks(rotation=0)
    plt.tight_layout()

    plt.savefig(OUTPUT_DIR / "02_complaints_by_location.png")
    plt.close()

    # CHART 3: Cleanliness score distribution
    plt.figure(figsize=(9, 5))

    plt.hist(
        df["cleanliness_score"],
        bins=8,
        edgecolor="black"
    )

    plt.title("Distribution of Cleanliness Scores")
    plt.xlabel("Cleanliness Score")
    plt.ylabel("Number of Records")
    plt.tight_layout()

    plt.savefig(OUTPUT_DIR / "03_cleanliness_histogram.png")
    plt.close()

    # CHART 4: Footfall vs complaints
    plt.figure(figsize=(9, 5))

    plt.scatter(
        df["footfall"],
        df["complaints"]
    )

    plt.title("Footfall vs Complaints")
    plt.xlabel("Footfall")
    plt.ylabel("Number of Complaints")
    plt.tight_layout()

    plt.savefig(OUTPUT_DIR / "04_footfall_vs_complaints.png")
    plt.close()

    # CHART 5: Cleanliness trend over time
    df["inspection_date"] = pd.to_datetime(
        df["inspection_date"]
    )

    daily_cleanliness = (
        df.groupby("inspection_date")["cleanliness_score"]
        .mean()
        .sort_index()
    )

    plt.figure(figsize=(10, 5))

    plt.plot(
        daily_cleanliness.index,
        daily_cleanliness.values,
        marker="o"
    )

    plt.title("Cleanliness Trend Over Inspection Dates")
    plt.xlabel("Inspection Date")
    plt.ylabel("Average Cleanliness Score")
    plt.xticks(rotation=45)
    plt.tight_layout()

    plt.savefig(OUTPUT_DIR / "05_cleanliness_trend.png")
    plt.close()

    print("\nAll five charts created successfully!")

    print("\nSaved charts in:")
    print(OUTPUT_DIR)


def main():
    df = load_data()

    if df is None or df.empty:
        return

    create_visualizations(df)


if __name__ == "__main__":
    main()
