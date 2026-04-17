<?php

namespace App\Http\Controllers;

use App\Models\Match_;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(Request $request, $matchId)
    {
        $match = $this->getMatchOrFail($matchId, $request->user()->id);
        if (! $match) {
            return response()->json(['message' => 'Match not found or not yours.'], 403);
        }

        $messages = $match->messages()->with('sender:id,name')->orderBy('created_at')->get();

        return response()->json($messages);
    }

    public function store(Request $request, $matchId)
    {
        $match = $this->getMatchOrFail($matchId, $request->user()->id);
        if (! $match) {
            return response()->json(['message' => 'Match not found or not yours.'], 403);
        }

        $data = $request->validate([
            'body' => 'required|string|max:2000',
        ]);

        $message = Message::create([
            'match_id'  => $match->id,
            'sender_id' => $request->user()->id,
            'body'      => $data['body'],
        ]);

        return response()->json($message->load('sender:id,name'), 201);
    }

    private function getMatchOrFail($matchId, $userId)
    {
        return Match_::where('id', $matchId)
            ->where(function ($q) use ($userId) {
                $q->where('user1_id', $userId)
                  ->orWhere('user2_id', $userId);
            })
            ->first();
    }
}
