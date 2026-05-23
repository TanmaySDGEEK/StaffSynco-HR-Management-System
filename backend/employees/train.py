import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
import joblib

# Load dataset
df = pd.read_csv("employee_data.csv")

# Target column
y = df["Productivity_Score"]

# Features
X = df.drop("Productivity_Score", axis=1)


categorical_cols = [
    "Department",
    "Remote_Work",
    "Job_Level",
    "Work_Life_Balance"
]

# Numerical columns
numerical_cols = [col for col in X.columns if col not in categorical_cols]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        ("cat", OneHotEncoder(handle_unknown='ignore'), categorical_cols),
        ("num", "passthrough", numerical_cols)
    ]
)

# Model pipeline
model = Pipeline(steps=[
    ("preprocessor", preprocessor),
    ("regressor", RandomForestRegressor(n_estimators=100, random_state=42))
])

# Train model
model.fit(X, y)

# Save model
joblib.dump(model, "ml_model.pkl")

print("✅ Model trained and saved as ml_model.pkl")