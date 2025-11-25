<?php

namespace App\Providers;

use App\Repositories\v1\Interfaces\SsoUserInterface;
use App\Repositories\v1\SsoUserRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
        $this->app->bind(SsoUserInterface::class, SsoUserRepository::class);
    }
}
