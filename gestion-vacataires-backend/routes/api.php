<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\VacataireController;

Route::get('/vacataires', [VacataireController::class, 'index']);
Route::post('/vacataires', [VacataireController::class, 'store']);
Route::put('/vacataires/{id}', [VacataireController::class, 'update']);
Route::delete('/vacataires/{id}', [VacataireController::class, 'destroy']);