<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\WorkoutController;
use App\Http\Controllers\Api\FavoriteExerciseController;

// Pubbliche
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protette
Route::middleware('auth:sanctum')->group(function () {
    // Esercizi
    Route::get('/exercises', [ExerciseController::class, 'index']);
    Route::post('/exercises', [ExerciseController::class, 'store']);
    Route::get('/exercises/{exercise}', [ExerciseController::class, 'show']);
    Route::get('/exercises/muscle-groups', [ExerciseController::class, 'muscleGroups']);

    // Preferiti
    Route::get('/favorites', [FavoriteExerciseController::class, 'index']);
    Route::post('/favorites', [FavoriteExerciseController::class, 'store']);
    Route::delete('/favorites/{exerciseId}', [FavoriteExerciseController::class, 'destroy']);
    Route::get('/favorites/check/{exerciseId}', [FavoriteExerciseController::class, 'check']);

    // Workout
    Route::get('/workouts', [WorkoutController::class, 'index']);
    Route::post('/workouts', [WorkoutController::class, 'store']);
    Route::get('/workouts/{workout}', [WorkoutController::class, 'show']);
    Route::delete('/workouts/{workout}', [WorkoutController::class, 'destroy']);

    Route::post('/logout', [AuthController::class, 'logout']);
});
