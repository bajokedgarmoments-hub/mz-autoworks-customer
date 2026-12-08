<?php

use App\Http\Controllers\AccountController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\NoticeController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Splash'))->name('splash');
Route::get('/media/{id}', [MediaController::class, 'show'])->whereNumber('id')->name('media');

// Only for people who are NOT logged in
Route::middleware('guest')->group(function () {
    Route::get('/login', fn () => Inertia::render('Login'))->name('login');
    Route::get('/register', fn () => Inertia::render('Register'))->name('register');
    Route::get('/forgot', fn () => Inertia::render('Forgot'))->name('forgot');
    Route::get('/reset/{token}', [AuthController::class, 'showReset'])->name('reset');

    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:10,1');
    Route::post('/forgot', [AuthController::class, 'forgot'])->middleware('throttle:6,1');
    Route::post('/reset', [AuthController::class, 'reset'])->middleware('throttle:10,1');
});

// Only for logged-in customers
Route::middleware('auth')->group(function () {
    Route::get('/home', [PageController::class, 'home'])->name('home');
    Route::get('/services', [PageController::class, 'services'])->name('services');
    Route::get('/gallery', [PageController::class, 'gallery'])->name('gallery');
    Route::get('/about', [PageController::class, 'about'])->name('about');
    Route::get('/contact', [PageController::class, 'contact'])->name('contact');
    Route::get('/book', [PageController::class, 'book'])->name('book');
    Route::get('/bookings', [BookingController::class, 'index'])->name('bookings');
    Route::get('/notifications', [NoticeController::class, 'index'])->name('notifications');
    Route::get('/account', [AccountController::class, 'show'])->name('account');

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/book', [BookingController::class, 'store'])->name('book.store');
    Route::patch('/bookings/{booking}/cancel', [BookingController::class, 'cancel'])->whereNumber('booking');
    Route::delete('/bookings/{booking}', [BookingController::class, 'destroy'])->whereNumber('booking');

    Route::patch('/notifications/{notice}/read', [NoticeController::class, 'read'])->whereNumber('notice');
    Route::post('/notifications/read-all', [NoticeController::class, 'readAll']);
    Route::delete('/notifications', [NoticeController::class, 'clear']);

    Route::patch('/account/profile', [AccountController::class, 'profile']);
    Route::patch('/account/password', [AccountController::class, 'password']);
    Route::delete('/account', [AccountController::class, 'destroy']);
});