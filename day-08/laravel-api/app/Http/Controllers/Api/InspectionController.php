<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inspection;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class InspectionController extends Controller
{
    // Get all inspections
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Inspection::with(['facility', 'inspector'])->get()
        ]);
    }

    // Create an inspection
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'facility_id' => 'required|exists:facilities,id',
            'inspector_id' => 'nullable|exists:employees,id',
            'inspection_date' => 'required|date',
            'condition_status' => [
                'required',
                Rule::in(['Excellent', 'Good', 'Average', 'Poor'])
            ],
            'remarks' => 'nullable|string',
        ]);

        $inspection = Inspection::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Inspection created successfully',
            'data' => $inspection->load(['facility', 'inspector'])
        ], 201);
    }

    // Get one inspection
    public function show(string $id): JsonResponse
    {
        $inspection = Inspection::with(['facility', 'inspector'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $inspection
        ]);
    }

    // Update an inspection
    public function update(Request $request, string $id): JsonResponse
    {
        $inspection = Inspection::findOrFail($id);

        $validated = $request->validate([
            'facility_id' => 'sometimes|required|exists:facilities,id',
            'inspector_id' => 'nullable|exists:employees,id',
            'inspection_date' => 'sometimes|required|date',
            'condition_status' => [
                'sometimes',
                'required',
                Rule::in(['Excellent', 'Good', 'Average', 'Poor'])
            ],
            'remarks' => 'nullable|string',
        ]);

        $inspection->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Inspection updated successfully',
            'data' => $inspection->load(['facility', 'inspector'])
        ]);
    }

    // Delete an inspection
    public function destroy(string $id): JsonResponse
    {
        $inspection = Inspection::findOrFail($id);
        $inspection->delete();

        return response()->json([
            'success' => true,
            'message' => 'Inspection deleted successfully'
        ]);
    }
}