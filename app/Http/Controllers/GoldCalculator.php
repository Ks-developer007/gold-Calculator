<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class GoldCalculator extends Controller
{
    public function index()
    {
        return Inertia::render("GoldCalulator");
    }
}
