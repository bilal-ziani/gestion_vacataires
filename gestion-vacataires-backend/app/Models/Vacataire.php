<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vacataire extends Model
{
    protected $fillable = [
        'nom',
        'email',
        'cin',
        'telephone',
        'specialite',
        'taux_horaire',
    ];
}