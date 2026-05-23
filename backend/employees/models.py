from django.db import models

class Employee(models.Model):
    Employee_ID = models.IntegerField()
    Age = models.IntegerField()
    
    Department = models.CharField(max_length=50)
    Job_Level = models.CharField(max_length=20)   # "Junior", "Mid", "Senior"
    
    Years_at_Company = models.IntegerField()
    Monthly_Hours_Worked = models.IntegerField()
    
    Remote_Work = models.CharField(max_length=10)  # "Yes"/"No"
    
    Meetings_per_Week = models.IntegerField()
    Tasks_Completed_Per_Day = models.FloatField()
    Overtime_Hours_Per_Week = models.FloatField()
    
    Work_Life_Balance = models.CharField(max_length=20)  # "Good", "Average"
    
    Job_Satisfaction = models.FloatField()
    Productivity_Score = models.FloatField(null=True, blank=True)
    
    Annual_Salary = models.FloatField()
    Absences_Per_Year = models.IntegerField()

    def __str__(self):
        return f"Employee {self.Employee_ID}"