$env:DATABASE_URL = $env:DATABASE_URL -ne $null ? $env:DATABASE_URL : "sqlite:///./allernmap.db"
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000


