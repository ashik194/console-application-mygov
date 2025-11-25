<?php
use App\Http\Controllers\v1\AuthController;
use App\Http\Controllers\v1\SsoUserDetailsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified', 'dashboardHandle'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    
    Route::prefix('admin')->group(function () {
        Route::get('dashboard', [SsoUserDetailsController::class, 'userList'])->name('admin.dashboard');
        Route::get('create-user', [SsoUserDetailsController::class, 'createUser'])->name('admin.user.create');
        Route::post('store-user', [SsoUserDetailsController::class, 'storeUser'])->name('admin.user.store');
        Route::put('/users/{id}/status', [SsoUserDetailsController::class, 'userStatusUpdate'])->name('user.status.update');
    });
    
    Route::prefix('vendor')->group(function () {
        Route::get('/dashboard', [AuthController::class, 'vendorDashboard'])->name('vendor.dashboard');
    });
    
});

require __DIR__.'/settings.php';
