<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/login', [App\Http\Controllers\Auth\AuthController::class, 'login']);
Route::post('/register', [App\Http\Controllers\Auth\AuthController::class, 'register']);
Route::middleware('auth:sanctum')->group(function () {
    // Protected routes can be added here
    Route::get('/me', [App\Http\Controllers\Auth\AuthController::class, 'me']);
    Route::apiResource('/users', App\Http\Controllers\UserController::class);
    Route::post('/logout', [App\Http\Controllers\Auth\AuthController::class, 'logout']);
});
