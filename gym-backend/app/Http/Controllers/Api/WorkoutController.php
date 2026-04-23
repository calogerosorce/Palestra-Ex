<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WorkoutLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WorkoutController extends Controller
{
    public function index()
    {
        $workouts = WorkoutLog::where('user_id', Auth::id())
            ->with('exercise')
            ->get();
        return response()->json($workouts, 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'exercise_id' => 'required|exists:exercises,id',
            'weight' => 'nullable|numeric',
            'reps' => 'required|integer',
            'sets' => 'required|integer',
            'performed_at' => 'required|date',
        ]);

        $validated['user_id'] = Auth::id();
        $workout = WorkoutLog::create($validated);
        $workout->load('exercise');

        return response()->json($workout, 201);
    }

    public function show(WorkoutLog $workout)
    {
        if ($workout->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($workout->load('exercise'), 200);
    }

    public function destroy(WorkoutLog $workout)
    {
        if ($workout->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $workout->delete();
        return response()->json(['message' => 'Deleted'], 200);
    }
}
