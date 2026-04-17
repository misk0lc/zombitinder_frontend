<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'match_id', 'zombie_id', 'survivor_id', 'type',
    ];

    public function match()
    {
        return $this->belongsTo(Match_::class, 'match_id');
    }

    public function zombie()
    {
        return $this->belongsTo(User::class, 'zombie_id');
    }

    public function survivor()
    {
        return $this->belongsTo(User::class, 'survivor_id');
    }
}
