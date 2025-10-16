from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import ContactSerializers

class ContactView(APIView):
    def post(self, request):
        serializer = ContactSerializers(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Contact submitted sucessfully!"}, status=status.HTTP_201_CREATED)
        return Response(serializer .errors, status=status.HTTP_400_BAD_REQUEST)