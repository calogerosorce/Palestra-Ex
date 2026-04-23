<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FavoriteExercise;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FavoriteExerciseController extends Controller
{
    public function index()
    {
        $favorites = Auth::user()->favoriteExercises()->get();
        return response()->json($favorites, 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'exercise_id' => 'required|exists:exercises,id',
        ]);

        $user = Auth::user();

        // Check if already favorited
        $exists = $user->favoriteExercises()->where('exercise_id', $validated['exercise_id'])->exists();

        if ($exists) {
            return response()->json(['message' => 'Exercise already in favorites'], 400);
        }

        $user->favoriteExercises()->attach($validated['exercise_id']);

        return response()->json(['message' => 'Exercise added to favorites'], 201);
    }

    public function destroy(Request $request, $exerciseId)
    {
        $user = Auth::user();
        $user->favoriteExercises()->detach($exerciseId);

        return response()->json(['message' => 'Exercise removed from favorites'], 200);
    }

    public function check($exerciseId)
    {
        $isFavorite = Auth::user()->favoriteExercises()
            ->where('exercise_id', $exerciseId)
            ->exists();

        return response()->json(['is_favorite' => $isFavorite], 200);
    }
}
