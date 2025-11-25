<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Http\Controllers\AuthenticatedSessionController as FortifyController;

class AuthController extends FortifyController
{
    //
    public function store(Request $request)
    {
        $request->validate([
            'email'     => 'required | email',
            'password'  => 'required',
        ]);

        if (! Auth::attempt($request->only('email', 'password'), $request->filled('remember'))) {
            return back()->withErrors([
                'email' => __('auth.failed'),
            ]);
        }

        $request->session()->regenerate();

        $user = Auth::user();

        return match($user->role) {
            'admin'     => redirect()->intended('/admin/dashboard'),
            'vendor'    => redirect()->intended('/vendor/dashboard'),
            'user'      => redirect()->intended('/dashboard'),
            default     => redirect()->intended('/'),
        };
    }

    public function adminDashboard()
    {
        
    }
    
    public function vendorDashboard()
    {
        // $userList = $this->sso_user_service->userList();
        return Inertia::render('vendor-user/vendorDashboard', ['user'=>auth()->user()]);
    }
}
