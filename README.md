# MZ Autoworks (Customer Web)

Laravel 13 + Inertia + React.

## Requirements
- PHP 8.3 or higher (check with `php -v`)
- Composer
- Node.js 20 or higher
- XAMPP (MySQL)

## Setup
1. Start **MySQL** in XAMPP.
2. Open http://localhost/phpmyadmin and create a database named `mz_autoworks`.
3. Click the database, go to **Import**, choose `database/mz_autoworks.sql`, then click **Go**.
4. Open a terminal in this project folder and run:

```
composer install
copy .env.example .env
php artisan key:generate
```

5. Open `.env` and make sure these values are set:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mz_autoworks
DB_USERNAME=root
DB_PASSWORD=
```

6. Build and run:

```
npm install
npm run build
php artisan optimize:clear
php artisan serve --port=8000
```

7. Open http://localhost:8000

## Notes
- The admin web uses the same database. Import the SQL file only once.
- If `composer install` says PHP 8.3 is required, update XAMPP to a version with PHP 8.3 or higher.