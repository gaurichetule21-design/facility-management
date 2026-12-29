
# Day 3 - Data Analysis & Python for AI/ML

## Objective

Learn to inspect, clean, analyze and visualize real-world data.

## Project: Facility Data Analysis

This project analyzes facility inspection data using NumPy, Pandas and Matplotlib.

## 1. Dataset

File: `dataset/facilities.csv`

Dataset fields:

- facility_id
- location
- cleanliness_score
- odor_score
- waste_level
- water_availability
- footfall
- complaints
- inspection_date

The dataset includes missing values, duplicate records, invalid values and an unusual footfall value for data-cleaning practice.

## 2. Data Cleaning

File: `data-cleaning/clean_data.py`

Operations:

- Inspect data types and dataset structure.
- Identify missing values.
- Detect duplicate records.
- Identify invalid scores and negative values.
- Remove duplicate and invalid records.
- Fill missing numerical values using median.
- Handle missing categorical values.
- Detect outliers using the IQR method.
- Export cleaned dataset.

Output: `dataset/cleaned_facilities.csv`

Outliers are identified and reported, not automatically removed.

## 3. Data Analysis

File: `analysis/facility_analysis.py`

Analysis includes:

- Total facility records.
- NumPy arrays, dimensions and shape.
- Mean, median, minimum and maximum.
- Standard deviation.
- Location-wise statistics.
- Department/location category grouping.
- Water availability analysis.
- Footfall and complaint correlation.
- Data-driven insights.

## 4. Data Visualization

File: `visualizations/create_charts.py`

Five visualizations:

1. Average cleanliness by location - Bar chart.
2. Total complaints by location - Bar chart.
3. Cleanliness score distribution - Histogram.
4. Footfall vs complaints - Scatter plot.
5. Cleanliness over inspection dates - Line chart.

## 5. Technologies Used

- Python
- NumPy
- Pandas
- Matplotlib
- CSV
- Statistical analysis

## 6. How to Run

Install dependencies:

```bash
python -m pip install numpy pandas matplotlib
```

Run data cleaning:

```bash
python day-03/data-cleaning/clean_data.py
```

Run data analysis:

```bash
python day-03/analysis/facility_analysis.py
```

Generate visualizations:

```bash
python day-03/visualizations/create_charts.py
```

## 7. Key Findings

The analysis calculates:

- Which location has the lowest average cleanliness score.
- Which location has the highest number of complaints.
- How average cleanliness differs by water availability.
- Whether footfall and complaints show a correlation.

Actual findings are generated from the cleaned dataset when the analysis script runs.

## 8. Learning Outcomes

- Understand NumPy arrays and numerical operations.
- Read and process CSV data using Pandas.
- Handle missing, duplicate and invalid data.
- Identify potential outliers using IQR.
- Perform grouping and aggregation.
- Calculate statistical measures.
- Create charts using Matplotlib.
- Extract meaningful insights from data.
