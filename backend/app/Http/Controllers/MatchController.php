<?php

namespace App\Http\Controllers;

use App\Models\Match_;
use Illuminate\Http\Request;

class MatchController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $matches = Match_::where('user1_id', $userId)
            ->orWhere('user2_id', $userId)
            ->with(['user1.profile', 'user2.profile'])
            ->get()
            ->map(function ($match) use ($userId) {
                $other = $match->user1_id == $userId ? $match->user2 : $match->user1;
                return [
                    'match_id'      => $match->id,
                    'matched_at'    => $match->created_at,
                    'other_user'    => [
                        'id'       => $other->id,
                        'name'     => $other->name,
                        'profile'  => $other->profile,
                    ],
                ];
            });

        return response()->json($matches);
    }
}
