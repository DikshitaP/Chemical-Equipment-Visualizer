import pandas as pd
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Dataset
from .serializers import DatasetSerializer
from rest_framework.generics import ListAPIView
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Dataset
import pandas as pd
import os


class UploadCSVView(APIView):

    def post(self, request):
        if 'file' not in request.FILES:
            return Response(
                {"error": "No file provided"},
                status=status.HTTP_400_BAD_REQUEST
            )

        file = request.FILES['file']

        try:
            df = pd.read_csv(file)
            df.columns = df.columns.str.strip()

            total_equipment = len(df)
            avg_flowrate = df['Flowrate'].mean()
            avg_pressure = df['Pressure'].mean()
            avg_temperature = df['Temperature'].mean()

            type_distribution = df['Type'].value_counts().to_dict()

            dataset = Dataset.objects.create(
                file_name=file.name,
                total_equipment=total_equipment,
                avg_flowrate=avg_flowrate,
                avg_pressure=avg_pressure,
                avg_temperature=avg_temperature,
                type_distribution=type_distribution
            )
            # Keep only last 5 datasets
            if Dataset.objects.count() > 5:
                oldest = Dataset.objects.order_by('uploaded_at').first()
                oldest.delete()


            serializer = DatasetSerializer(dataset)

            return Response(serializer.data, status=status.HTTP_201_CREATED)

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )

class DatasetHistoryView(ListAPIView):
    queryset = Dataset.objects.all().order_by('-uploaded_at')[:5]
    serializer_class = DatasetSerializer

class DatasetAnalyticsView(APIView):
    def get(self, request, pk):
        try:
            dataset = Dataset.objects.get(pk=pk)
        except Dataset.DoesNotExist:
            return Response({"error": "Dataset not found"}, status=404)

        data = {
            "id": dataset.id,
            "file_name": dataset.file_name,
            "uploaded_at": dataset.uploaded_at,
            "total_equipment": dataset.total_equipment,
            "avg_flowrate": dataset.avg_flowrate,
            "avg_pressure": dataset.avg_pressure,
            "avg_temperature": dataset.avg_temperature,
            "type_distribution": dataset.type_distribution,
        }

        return Response(data)