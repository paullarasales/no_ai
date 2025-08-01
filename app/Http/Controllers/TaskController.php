<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Task;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function create()
    {
        return Inertia::render('Task');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string'
        ]);

        $user = Auth::id();

        $task = Task::create([
            'name' => $request->name,
            'description' => $request->description,
            'user_id' => $user
        ]);

        return back()->with('success', 'Task Created Successfully!');
    }

    public function getTasks()
    {
        $tasks = Task::where('user_id', auth()->id())
            ->latest()
            ->get();

        return response()->json([
            'tasks' => $tasks
        ]);
    }
}
