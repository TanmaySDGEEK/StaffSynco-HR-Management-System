from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Employee
from .serializers import EmployeeSerializer

import os
import joblib
import pandas as pd
from django.conf import settings


model = None


model_path = os.path.join(settings.BASE_DIR, 'employees', 'ml_model.pkl')

print("Trying to load model from:", model_path)

if os.path.exists(model_path):
    try:
        model = joblib.load(model_path)
        print("Model loaded successfully")
    except Exception as e:
        print("Error loading model:", e)
else:
    print("Model file NOT FOUND at:", model_path)




class PredictEfficiency(APIView):

    def post(self, request):
        
        if model is None:
            return Response({
                "error": "Model not loaded. Check ml_model.pkl path."
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        try:
            data = request.data
            input_dict = {
                "Employee_ID": int(data["Employee_ID"]),
                "Age": int(data["Age"]),
                "Department": data["Department"],
                "Job_Level": data["Job_Level"],
                "Years_at_Company": int(data["Years_at_Company"]),
                "Monthly_Hours_Worked": int(data["Monthly_Hours_Worked"]),
                "Remote_Work": data["Remote_Work"],
                "Meetings_per_Week": int(data["Meetings_per_Week"]),
                "Tasks_Completed_Per_Day": float(data["Tasks_Completed_Per_Day"]),
                "Overtime_Hours_Per_Week": float(data["Overtime_Hours_Per_Week"]),
                "Work_Life_Balance": data["Work_Life_Balance"],
                "Job_Satisfaction": float(data["Job_Satisfaction"]),
                "Annual_Salary": float(data["Annual_Salary"]),
                "Absences_Per_Year": int(data["Absences_Per_Year"])
            }

            input_df = pd.DataFrame([input_dict])

          
            prediction = model.predict(input_df)[0]

        
            data["Productivity_Score"] = prediction
            serializer = EmployeeSerializer(data=data)

            if serializer.is_valid():
                serializer.save()
            else:
                return Response(serializer.errors, status=400)


            return Response({
                "prediction": round(float(prediction), 2)
            })

        except Exception as e:
            return Response({
                "error": str(e)
            }, status=500)