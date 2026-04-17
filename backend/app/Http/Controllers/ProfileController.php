<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $profile = $request->user()->profile;

        if (! $profile) {
            return response()->json(['message' => 'No profile found'], 404);
        }

        return response()->json($profile);
    }

    public function store(Request $request)
    {
        if ($request->user()->profile) {
            return response()->json(['message' => 'Profile already exists. Use PUT to update.'], 409);
        }

        $data = $request->validate([
            'type'      => 'required|in:zombie,survivor',
            'nickname'  => 'required|string|max:255',
            'bio'       => 'nullable|string',
            'image_url' => 'nullable|string',
            'age'       => 'nullable|integer|min:0',
        ]);

        $data['status'] = $data['type'] === 'zombie' ? 'undead' : 'alive';

        $profile = $request->user()->profile()->create($data);

        return response()->json($profile, 201);
    }

    public function update(Request $request)
    {
        $profile = $request->user()->profile;

        if (! $profile) {
            return response()->json(['message' => 'No profile found'], 404);
        }

        $data = $request->validate([
            'nickname'  => 'sometimes|string|max:255',
            'bio'       => 'nullable|string',
            'image_url' => 'nullable|string',
            'age'       => 'nullable|integer|min:0',
        ]);

        $profile->update($data);

        return response()->json($profile);
    }

    public function index(Request $request)
    {
        $userId = $request->user()->id;

        // Get IDs already swiped
        $swipedIds = $request->user()->swipes()->pluck('swiped_id')->toArray();
        $swipedIds[] = $userId;

        $profiles = \App\Models\Profile::with('user')
            ->whereNotIn('user_id', $swipedIds)
            ->where('status', '!=', 'dead')
            ->get();

        return response()->json($profiles);
    }
}
