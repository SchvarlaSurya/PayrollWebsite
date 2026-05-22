<?php

namespace App\Http\Responses;

use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\RegisterResponse as RegisterResponseContract;
use Laravel\Fortify\Fortify;

class RegisterResponse implements RegisterResponseContract
{
    public function toResponse($request)
    {
        $request->session()->flash('success', 'Akun berhasil dibuat. Selamat datang!');

        return $request->wantsJson()
            ? response()->json([], 201)
            : redirect()->intended(Fortify::redirects('register'));
    }
}