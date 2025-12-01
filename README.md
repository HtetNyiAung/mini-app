# Mini Shop

A clean and structured e-commerce sample application built with Laravel, following modern backend engineering patterns:

* Laravel Breeze authentication
* Role-based access control using Spatie Permission
* Laravel Passport for API authentication
* Repository, Service, DTO, and Action patterns
* Custom Exception handling
* Query Scopes for reusable filtering logic
* API resources (transformers) for consistent JSON responses

This project demonstrates scalable, testable, and maintainable Laravel architecture suitable for real-world applications.

---

## Documentation / Resources

All documentation files are stored in the `docs` directory:

* **Postman API Collection** – ready to import for testing APIs
* **Sequence Diagram** – shows the flow of key processes (orders, authentication, payments)
* **ERD Diagram** – database schema overview

---

## Login URLs

### Admin Panel

* URL: `/admin/login`
* Role-based access required

### Customer Portal

* URL: `/login`
* Standard user authentication (Breeze + Passport token for API)

---

## Table of Contents

* [Features](#features)
* [Requirements](#requirements)
* [Installation Guide](#installation-guide)
* [Architecture Patterns](#architecture-patterns)
* [Product Features](#product-features)
* [Next Steps / TODOs](#next-steps--todos)

---

## Features

### ✔ Authentication & Authorization

* Laravel Breeze login & registration
* Spatie Permission (RBAC) for Admin Panel
* Admin roles: Super Admin, Admin

### ✔ Product Management

* Categories (with nested `parent_id`)
* Products with price, stock, slug, status
* Multiple images per product

### ✔ Order Management

* Customer orders
* Order items with price snapshot at purchase
* COD payment flow

### ✔ Clean Architecture

* Repository Pattern
* Service Layer
* DTO Pattern
* Action Pattern
* Query Scopes
* Custom exception handling

### ✔ API Ready

* Laravel Passport token authentication
* Personal access client for customers

---

## Requirements

* PHP 8.1+
* Composer
* MySQL / PostgreSQL

---

## Installation Guide

1. **Clone the project**

```bash
git clone git@github.com:your-org/mini-shop.git
cd mini-shop
```

2. **Install dependencies**

```bash
composer install
npm install && npm run dev
```

3. **Copy environment file**

```bash
cp .env.example .env
```

4. **Generate application key**

```bash
php artisan key:generate
```

5. **Configure storage**

```bash
php artisan storage:link
```

6. **Run migrations**

```bash
php artisan migrate
```

7. **Seed default roles, admin, and sample categories/products**

```bash
php artisan db:seed
```

8. **Create personal access client for customers**

```bash
php artisan passport:client --personal --name="Customers Personal Access Client" --provider=customers
```

This generates a client ID and secret used to issue personal access tokens for customer API authentication.

---

## Architecture Patterns

### ✔ Action Pattern Benefits

* **Single responsibility** – each action performs one task
* **Reusable** – usable in controllers, commands, jobs, API endpoints
* **Highly testable** – isolated unit for easier testing
* **Cleaner controllers** – reduces dependency injection complexity
* **Clear business isolation** – maintainable and scalable

Example:

```php
class CreateOrderAction
{
    public function execute(OrderCreateDTO $dto)
    {
        // business logic
    }
}
```

### ✔ DTO Pattern Benefits

* **Type-safe** data containers
* **Centralized transformation** logic
* **Immutable properties**
* **Validation before object creation**

Example:

```php
class ProductCreateDTO
{
    public function __construct(
        public readonly string $name,
        public readonly int $categoryId,
        public readonly float $price
    ) {}
}
```

### Repository Pattern

* Centralized CRUD logic in `BaseRepository`

### Service Pattern

* Business rules encapsulated in services

### Custom Exceptions

* Domain-specific exceptions for predictable API behavior

### Query Scopes

* Reusable model filtering:

```php
public function scopeActive($query)
{
    return $query->where('status', 'active');
}
```

---

## Product Features

* Supports category nesting
* Multiple images per product with `is_main` flag
* Stock deduction on order creation
* Status-based visibility using query scopes

---

## Next Steps / TODOs

* Write **unit tests** for models, services, and actions
* Write **feature tests** for key user flows (orders, products)
* Create **API documentation** for all endpoints
* Implement **daily log backup** and upload to **S3** for day-by-day storage
* Implement email notifications for order status updates
* Add admin product import/export functionality
