<p align="center">
  <a href="https://laravel.com" target="_blank">
    <img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo">
  </a>
</p>

<p align="center">
  <a href="https://github.com/umarmushtaq381-ops/laravel-todo-app/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/umarmushtaq381-ops/laravel-todo-app/tests.yml?branch=main" alt="Build Status">
  </a>
  <a href="https://packagist.org/packages/laravel/framework">
    <img src="https://img.shields.io/packagist/v/laravel/framework" alt="Laravel Version">
  </a>
  <a href="https://github.com/umarmushtaq381-ops/laravel-todo-app/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/umarmushtaq381-ops/laravel-todo-app" alt="License">
  </a>
</p>

# 📝 Todo Application (Laravel 12 + Vue 3.5 + MySQL)

A **full-stack Todo Application** built with **Laravel 12.0 (API backend)**, **Vue.js 3.5.12 (SPA frontend)**, and **MySQL**.  
This project follows **OOP best practices** with **Single Action Classes** for business logic, keeping controllers clean and minimal.

---

## ✨ Features

- 🔑 **User Authentication** (Register & Login) with Laravel Sanctum  
- ✅ **Todo Management (CRUD)**  
  - Title (required), Description (optional)  
  - Status: `pending`, `in-progress`, `completed`  
  - Due date (optional)  
  - Todos are private per user  
- 📋 **Dashboard**: create, edit, delete, and mark todos complete  
- 🎨 **Vue 3 SPA** with Vue Router & Axios  
- ⚡ **RESTful API** with validation & error handling  
- 🗄️ **MySQL database** with foreign key constraints  

**Bonus Features (if enabled):**  
🔍 Search & filter | 📄 Pagination | 🧪 Unit tests 

---

## 📂 Project Structure

```
app/
  Actions/
    UserCreateAction.php
    TodoCreateAction.php
    TodoUpdateAction.php
  Http/
    Controllers/
  Models/
resources/
  js/
    components/
      TodoList.vue
      TodoItem.vue
      TodoForm.vue
      Login.vue
      Register.vue
      Dashboard.vue
---

## ⚙️ Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/umarmushtaq381-ops/laravel-todo-app.git
cd laravel-todo-app
```

### 2. Backend Setup (Laravel 12)
```bash
composer install
cp .env.example .env
php artisan key:generate
```

Update `.env` with your MySQL credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo_app
DB_USERNAME=root
DB_PASSWORD=
```

Run migrations & seed data:
```bash
php artisan migrate --seed
```

Start Laravel server:
```bash
php artisan serve
```

API available at:  
👉 `http://127.0.0.1:8000/api`

---

### 3. Frontend Setup (Vue 3.5.12)
```bash
npm install
npm run dev
```

Frontend available at:  
👉 `http://localhost:5173`

---

## 📚 API Endpoints

| Method | Endpoint        | Description         | Auth |
|--------|----------------|---------------------|------|
| POST   | /api/register  | Register new user   | No   |
| POST   | /api/login     | Login user          | No   |
| GET    | /api/todos     | List user todos     | Yes  |
| POST   | /api/todos     | Create todo         | Yes  |
| GET    | /api/todos/{id}| Show todo           | Yes  |
| PUT    | /api/todos/{id}| Update todo         | Yes  |
| DELETE | /api/todos/{id}| Delete todo         | Yes  |

---

## 🧪 Testing

**Backend (PHPUnit):**
```bash
php artisan test
```

**Frontend (Vitest):**
```bash
npm run test
```

---

## 🛠️ Tech Stack

- **Backend**: Laravel 12.0, PHP 8.2+, Sanctum  
- **Frontend**: Vue 3.5.12, Vue Router, Axios, Vite  
- **Database**: MySQL  
- **Testing**: PHPUnit, Vitest  
- **Dev Tools**: Composer, Node.js, NPM, Docker (optional)  

---

## 👨‍💻 Author

Developed by [Umar Mushtaq](https://github.com/umarmushtaq381-ops).

---

## 📜 License

This project is open-sourced under the [MIT license](https://opensource.org/licenses/MIT).
