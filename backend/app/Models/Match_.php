<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Match_ extends Model
{
    protected $table = 'matches';

    protected $fillable = [
        'user1_id', 'user2_id',
    ];

    public function user1()
    {
        return $this->belongsTo(User::class, 'user1_id');
    }

    public function user2()
    {
        return $this->belongsTo(User::class, 'user2_id');
    }

    public function messages()
    {
        return $this->hasMany(Message::class, 'match_id');
    }

    public function events()
    {
        return $this->hasMany(Event::class, 'match_id');
    }
}
