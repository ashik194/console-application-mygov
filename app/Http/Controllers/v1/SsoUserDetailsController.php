<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\v1\VendorCreateRequest;
use App\Services\SsoUserService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class SsoUserDetailsController extends Controller
{
    //

    public function __construct(private readonly SsoUserService $sso_user_service)
    {
    }

    public function userList()
    {
        $userList = $this->sso_user_service->userList();
        return Inertia::render('dashboard',['userList' => $userList]);
    }

    public function createUser()
    {
        return Inertia::render('admin-user/createUser');
    }
    
    public function storeUser(VendorCreateRequest $request)
    {
        $this->sso_user_service->storeUser($request);
        return redirect()->back();
    }

    public function userStatusUpdate($id, Request $request)
    {
        $this->sso_user_service->userStatusUpdate($id, $request->status);
        return redirect()->back();
    }
}
