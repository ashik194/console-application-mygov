<?php

namespace App\Repositories\v1\Interfaces;

interface SsoUserInterface
{
    public function userList();
    public function userStatusUpdate($id, $status);
    public function storeUser($request);
}