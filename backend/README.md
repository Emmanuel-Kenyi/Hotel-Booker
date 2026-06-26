# Backend Setup

This folder is the Django REST backend.

From `D:\Desktop\Hotel Booker\backend`:

```bash
.\.venv\Scripts\Activate.ps1
python manage.py migrate
python manage.py seed_demo
python manage.py runserver 0.0.0.0:5000
```

If Django raises `ModuleNotFoundError: No module named 'dj_database_url'`, install the requirements in the same Python environment you use to run `manage.py`:

```bash
python -m pip install -r requirements.txt
```

If activation is blocked by PowerShell policy, run commands through the virtualenv Python directly:

```bash
.\.venv\Scripts\python.exe manage.py runserver 0.0.0.0:5000
```

API base URL:

```text
http://localhost:5000/api
```
