from django.contrib.auth.models import AbstractUser
from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class User(AbstractUser):
    class Roles(models.TextChoices):
        ADMIN = 'ADMIN', 'Admin'
        DEPT_HEAD = 'HEAD', 'Department Head'
        STAFF = 'STAFF', 'Staff'

    role = models.CharField(max_length=20, choices=Roles.choices, default=Roles.STAFF)
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True, related_name='members')

    def __str__(self):
        return f"{self.username} ({self.role})"
