<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SalaryComponent extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'type', 'amount', 'is_fixed'];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'is_fixed' => 'boolean',
        ];
    }
}