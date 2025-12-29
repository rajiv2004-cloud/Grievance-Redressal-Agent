from django.core.management.base import BaseCommand
from users.models import Department, User

class Command(BaseCommand):
    help = 'Seeds initial departments and users'

    def handle(self, *args, **options):
        departments = [
            'Water Department',
            'Electric Department',
            'Police Department',
            'Sanitation Department',
            'Education Department'
        ]

        for dept_name in departments:
            dept, created = Department.objects.get_or_create(name=dept_name)
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created department: {dept_name}'))

            # Create a dummy staff member for each
            username = f"staff_{dept_name.split()[0].lower()}"
            if not User.objects.filter(username=username).exists():
                User.objects.create_user(
                    username=username,
                    email=f"{username}@example.com",
                    password="password123",
                    role=User.Roles.STAFF,
                    department=dept
                )
                self.stdout.write(self.style.SUCCESS(f'Created user: {username}'))

        # Create Admin
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin')
            self.stdout.write(self.style.SUCCESS('Created superuser: admin'))
