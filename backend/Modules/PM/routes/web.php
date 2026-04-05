<?php

use Illuminate\Support\Facades\Route;
use Modules\PM\Http\Controllers\PMController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('pms', PMController::class)->names('pm');
});
