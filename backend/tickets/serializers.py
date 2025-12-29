from rest_framework import serializers
from .models import Ticket
from users.models import Department, User

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ['id', 'name', 'description']

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'department']

class TicketSerializer(serializers.ModelSerializer):
    department = DepartmentSerializer(read_only=True)
    assignee = UserSerializer(read_only=True)

    class Meta:
        model = Ticket
        fields = '__all__'
