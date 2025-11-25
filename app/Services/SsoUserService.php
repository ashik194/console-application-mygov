<?php

namespace App\Services;

use App\Repositories\v1\Interfaces\SsoUserInterface;

class SsoUserService
{
    public function __construct(private readonly SsoUserInterface $sso_user_interface)
    {
        
    }
    
    public function userList()
    {
        return $this->sso_user_interface->userList();
    }

    public function storeUser($request)
    {
        return $this->sso_user_interface->storeUser($request);
    }
    
    public function userStatusUpdate($id, $status)
    {
        return $this->sso_user_interface->userStatusUpdate($id, $status);
    }
}