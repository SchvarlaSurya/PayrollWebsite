<?php

namespace App\Listeners;

use Illuminate\Auth\Events\Failed;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class LogFailedLoginAttempt
{
    public function handle(Failed $event): void
    {
        if (request()->is('login') || request()->has('email') && request()->has('password') && !request()->has('name')) {
            session()->flash('error', 'Email atau kata sandi yang Anda masukkan salah.');
        }
    }
}