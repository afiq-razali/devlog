<?php

use Illuminate\Support\Facades\Route;
use Modules\PM\Http\Controllers\PMController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('pms', PMController::class)->names('pm');
});
