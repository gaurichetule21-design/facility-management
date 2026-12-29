# Day 4 — Machine Learning: Facility Hygiene Risk Prediction

## Objective
Build a machine learning classification model to predict facility hygiene risk using inspection-related data.

## Technologies
- Python
- NumPy
- Pandas
- Scikit-learn
- Joblib

## Features
- Cleanliness score
- Odor score
- Waste level
- Complaints
- Footfall
- Hours since cleaning

## Target
`hygiene_risk`: Low, Medium, High.

## Workflow
1. Dataset generation
2. Data cleaning and preprocessing
3. Exploratory data inspection
4. Feature selection
5. Train/test split
6. Logistic Regression training
7. Random Forest training
8. Model evaluation
9. Model comparison
10. New facility prediction

## Algorithms Compared
- Logistic Regression
- Random Forest Classifier

## Evaluation
Models are compared using accuracy, weighted precision, weighted recall, weighted F1 score and confusion matrices.

The selected model is saved as `models/best_model.pkl`.

## Dataset Limitation
The dataset is synthetic, and risk labels are generated using predefined rules for educational purposes. Results do not establish real-world prediction performance.

## Possible Improvements
- Collect real facility inspection data.
- Increase the dataset size.
- Tune model hyperparameters.
- Apply cross-validation.
- Evaluate performance on independent real-world data.
- Monitor class imbalance and prediction errors.