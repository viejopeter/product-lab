# Product Lab

A full-stack application with a Django (DRF) backend and a Next.js frontend.

## Project Structure

- `backend/`: Django project (`dessertshop`) and apps (`products`).
- `frontend/`: Next.js application.

## Getting Started

### Backend (Django)

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    python -m venv venv
    # Windows
    venv\Scripts\activate
    # Linux/Mac
    source venv/bin/activate
    ```

3.  **Install dependencies:**
    *(Note: Ensure you have a requirements.txt, or install packages manually if not present)*
    ```bash
    pip install django djangorestframework django-cors-headers python-dotenv psycopg2-binary
    ```

4.  **Set up Environment Variables:**
    Create a `.env` file in `backend/` with your database credentials:
    ```
    SECRET_KEY=your_secret_key
    DB_NAME=productlab_db
    DB_USER=productlab_user
    DB_PASSWORD=your_password
    DB_HOST=localhost
    DB_PORT=5432
    ```

5.  **Run Migrations:**
    ```bash
    python manage.py migrate
    ```

6.  **Run the Server:**
    ```bash
    python manage.py runserver
    ```
    The API will be available at `http://localhost:8000/api/`.

### Frontend (Next.js)

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env.local` file in `frontend/` (if not already present):
    ```
    NEXT_PUBLIC_API_URL=http://localhost:8000/api
    ```

4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The app will be running at `http://localhost:3000`.
