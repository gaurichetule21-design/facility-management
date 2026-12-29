<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class FacilityController extends Controller
{
    // Get all facilities
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Facility::all()
        ]);
    }

    // Create a facility
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'facility_name' => 'required|string|max:150',
            'location' => 'required|string|max:255',
            'facility_type' => 'nullable|string|max:100',
            'condition_status' => [
                'nullable',
                Rule::in(['Excellent', 'Good', 'Average', 'Poor'])
            ],
        ]);

        $facility = Facility::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility created successfully',
            'data' => $facility
        ], 201);
    }

    // Get one facility
    public function show(string $id): JsonResponse
    {
        $facility = Facility::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $facility
        ]);
    }

    // Update a facility
    public function update(Request $request, string $id): JsonResponse
    {
        $facility = Facility::findOrFail($id);

        $validated = $request->validate([
            'facility_name' => 'sometimes|required|string|max:150',
            'location' => 'sometimes|required|string|max:255',
            'facility_type' => 'nullable|string|max:100',
            'condition_status' => [
                'nullable',
                Rule::in(['Excellent', 'Good', 'Average', 'Poor'])
            ],
        ]);

        $facility->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Facility updated successfully',
            'data' => $facility
        ]);
    }

    // Delete a facility
    public function destroy(string $id): JsonResponse
    {
        $facility = Facility::findOrFail($id);
        $facility->delete();

        return response()->json([
            'success' => true,
            'message' => 'Facility deleted successfully'
        ]);
    }
}