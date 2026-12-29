<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class ComplaintController extends Controller
{
    // Get all complaints
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Complaint::with(['facility', 'user'])->get()
        ]);
    }

    // Create a complaint
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'user_id' => 'nullable|exists:users,id',
            'complaint_title' => 'required|string|max:150',
            'description' => 'nullable|string',
            'status' => [
                'nullable',
                Rule::in(['Pending', 'In Progress', 'Resolved'])
            ],
        ]);

        $complaint = Complaint::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Complaint created successfully',
            'data' => $complaint->load(['facility', 'user'])
        ], 201);
    }

    // Get one complaint
    public function show(string $id): JsonResponse
    {
        $complaint = Complaint::with(['facility', 'user'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $complaint
        ]);
    }

    // Update a complaint
    public function update(Request $request, string $id): JsonResponse
    {
        $complaint = Complaint::findOrFail($id);

        $validated = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'user_id' => 'nullable|exists:users,id',
            'complaint_title' => 'sometimes|required|string|max:150',
            'description' => 'nullable|string',
            'status' => [
                'sometimes',
                'nullable',
                Rule::in(['Pending', 'In Progress', 'Resolved'])
            ],
        ]);

        $complaint->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Complaint updated successfully',
            'data' => $complaint->load(['facility', 'user'])
        ]);
    }

    // Delete a complaint
    public function destroy(string $id): JsonResponse
    {
        $complaint = Complaint::findOrFail($id);
        $complaint->delete();

        return response()->json([
            'success' => true,
            'message' => 'Complaint deleted successfully'
        ]);
    }
}