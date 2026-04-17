<?php

namespace App\Http\Controllers;

use App\Models\Match_;
use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{
    /**
     * "Eat" event – a zombie eats a survivor.
     * Requirements:
     *  - There must be a match between the two users
     *  - One must be a zombie, the other a survivor
     *  - The survivor must still be alive
     */
    public function eat(Request $request, $matchId)
    {
        $userId = $request->user()->id;

        $match = Match_::where('id', $matchId)
            ->where(function ($q) use ($userId) {
                $q->where('user1_id', $userId)->orWhere('user2_id', $userId);
            })
            ->with(['user1.profile', 'user2.profile'])
            ->first();

        if (! $match) {
            return response()->json(['message' => 'Match not found or not yours.'], 403);
        }

        $me    = $match->user1_id == $userId ? $match->user1 : $match->user2;
        $other = $match->user1_id == $userId ? $match->user2 : $match->user1;

        if (! $me->profile || ! $other->profile) {
            return response()->json(['message' => 'Both users must have profiles.'], 422);
        }

        // Determine who is zombie, who is survivor
        $zombie   = null;
        $survivor = null;

        if ($me->profile->type === 'zombie' && $other->profile->type === 'survivor') {
            $zombie   = $me;
            $survivor = $other;
        } elseif ($me->profile->type === 'survivor' && $other->profile->type === 'zombie') {
            $zombie   = $other;
            $survivor = $me;
        } else {
            return response()->json(['message' => 'Eat requires one zombie and one survivor.'], 422);
        }

        if ($survivor->profile->status === 'dead') {
            return response()->json(['message' => 'Survivor is already dead.'], 422);
        }

        // Execute eat
        $survivor->profile->update(['status' => 'dead']);

        $event = Event::create([
            'match_id'    => $match->id,
            'zombie_id'   => $zombie->id,
            'survivor_id' => $survivor->id,
            'type'        => 'eat',
        ]);

        return response()->json([
            'message' => $zombie->profile->nickname . ' ate ' . $survivor->profile->nickname . '!',
            'event'   => $event,
        ], 201);
    }

    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $events = Event::where('zombie_id', $userId)
            ->orWhere('survivor_id', $userId)
            ->with(['zombie.profile', 'survivor.profile'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($events);
    }
}
