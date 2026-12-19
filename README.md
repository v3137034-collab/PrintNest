
# PrintNest

A full-stack 3D printing e-commerce platform built with Django REST Framework and React.

PrintNest allows customers to explore 3D-printed products, place orders, submit custom printing requests, and manage their accounts. Administrators can manage products, orders, customers, reviews, content, store settings, and custom requests.

## Project Structure

```text
PrintNest/
│
├── backend/
│   ├── accounts/
│   ├── catalog/
│   ├── config/
│   ├── content/
│   ├── orders/
│   ├── requests_app/
│   ├── store_settings/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
│
├── web/
│   ├── public-website/
│   ├── web-admin/
│   ├── user-panel/
│   └── shared-ui/
│
├── .gitignore
└── README.md
```

## Technology Stack

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT Authentication
- SQLite

### Frontend
- React
- Vite
- React Router
- Tailwind CSS
- JavaScript

## Main Features

### Public Website
- Product catalogue and product details
- Product search and category filtering
- Customer registration and login
- Shopping cart and checkout
- Order history
- Product reviews
- Custom 3D printing requests
- FAQs and dynamic content pages

### User Panel
- Customer dashboard
- My Orders
- Reviews
- Profile management
- Authentication and logout

### Web Admin
- Admin authentication
- Dashboard and reports
- Product and category management
- Order management
- Custom request management
- Review moderation
- Content and FAQ management
- Store settings
- Rule-based administrative assistant

### Backend
- REST API architecture
- JWT authentication
- Customer and admin permissions
- Order processing and stock management
- Tax and shipping calculations
- File upload validation
- Store configuration APIs

## Local Development Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd PrintNest
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` as a reference.

Configure:
- DJANGO_SECRET_KEY
- DJANGO_DEBUG
- DJANGO_ALLOWED_HOSTS

Run migrations:

```bash
python manage.py migrate
```

Create an administrator:

```bash
python manage.py createsuperuser
```

Start the backend:

```bash
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000

### 3. Public Website Setup

Open another terminal:

```bash
cd web/public-website
npm install
npm run dev
```

Public Website:

http://localhost:5173

### 4. Web Admin Setup

Open another terminal:

```bash
cd web/web-admin
npm install
npm run dev
```

Web Admin:

http://localhost:5174

### 5. User Panel Setup

Open another terminal:

```bash
cd web/user-panel
npm install
npm run dev
```

User Panel:

http://localhost:5175

## API Information

Backend API base URL:

```text
http://127.0.0.1:8000/api/
```

Important endpoints include:

| Module | Endpoint |
|---|---|
| Health | `/api/health` |
| Products | `/api/products/` |
| Categories | `/api/categories/` |
| Accounts | `/api/accounts/` |
| Orders | `/api/orders/` |
| Custom Requests | `/api/requests/` |
| Content | `/api/content/` |
| Store Settings | `/api/store/settings/` |

## Testing

The project has undergone:
- Backend Django system checks
- Frontend production builds
- Responsive design testing
- Customer authentication testing
- Admin authentication testing
- Order creation and management testing
- Custom request workflow testing
- Profile and order history testing

## Important Notes

- SQLite is currently used for local development.
- Checkout creates orders with payment status set to pending.
- A real payment gateway has not yet been integrated.
- The administrative assistant uses rule-based responses.
- Production deployment requires production-specific environment variables, database configuration, HTTPS, and security settings.

## Security

Never commit:
- `.env` files
- Secret keys or passwords
- Virtual environments
- Local SQLite databases
- Uploaded media
- `node_modules` folders

Use `.env.example` as a configuration template.

## Disclamer

This is a testing based and under development project, Updated and fully working project will come soon..!
