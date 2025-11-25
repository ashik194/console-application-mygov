<?php

namespace App\Repositories\v1;

use App\Models\User;
use App\Repositories\v1\Interfaces\SsoUserInterface;
use Illuminate\Support\Facades\Hash;

class SsoUserRepository implements SsoUserInterface
{
    public function userList()
    {
        return User::latest()->paginate(20);
    }
    
    public function storeUser($request)
    {
        return User::create([
            'citizen_id'    => $request['citizen_id'],
            'email'         => $request['email'],
            'mobile'        => $request['mobile'],
            'role'          => $request['role'],
            'nid'           => $request['nid'],
            'password'      => Hash::make($request['password']),
        ]);
    }

    public function userStatusUpdate($id, $status)
    {
        return User::where('id',$id)->update([
            'status' => $status
        ]);
    }
}