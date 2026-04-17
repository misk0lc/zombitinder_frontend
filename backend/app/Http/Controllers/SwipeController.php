<?php

namespace App\Http\Controllers;

use App\Models\Swipe;
use App\Models\Match_;
use Illuminate\Http\Request;

class SwipeController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'swiped_id' => 'required|exists:users,id',
            'direction' => 'required|in:like,dislike',
        ]);

        $swiperId = $request->user()->id;

        // Cannot swipe yourself
        if ($swiperId == $data['swiped_id']) {
            return response()->json(['message' => 'You cannot swipe yourself.'], 422);
        }

        // Check duplicate
        $exists = Swipe::where('swiper_id', $swiperId)
            ->where('swiped_id', $data['swiped_id'])
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'You already swiped this user.'], 422);
        }

        $swipe = Swipe::create([
            'swiper_id' => $swiperId,
            'swiped_id' => $data['swiped_id'],
            'direction' => $data['direction'],
        ]);

        $matched = false;

        // Check for mutual like → create match
        if ($data['direction'] === 'like') {
            $mutual = Swipe::where('swiper_id', $data['swiped_id'])
                ->where('swiped_id', $swiperId)
                ->where('direction', 'like')
                ->exists();

            if ($mutual) {
                // Ensure consistent ordering
                $ids = [min($swiperId, $data['swiped_id']), max($swiperId, $data['swiped_id'])];

                Match_::firstOrCreate([
                    'user1_id' => $ids[0],
                    'user2_id' => $ids[1],
                ]);

                $matched = true;
            }
        }

        return response()->json([
            'swipe'   => $swipe,
            'matched' => $matched,
        ], 201);
    }
}
