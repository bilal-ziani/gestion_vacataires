<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vacataire;
use Illuminate\Http\Request;

class VacataireController extends Controller
{
    public function index()
    {
        return response()->json(Vacataire::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'email' => 'required|email|unique:vacataires,email',
            'cin' => 'required|string|unique:vacataires,cin',
            'telephone' => 'nullable|string|max:20',
            'specialite' => 'nullable|string|max:255',
            'taux_horaire' => 'required|numeric|min:0',
        ]);

        $vacataire = Vacataire::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Vacataire ajouté avec succès',
            'data' => $vacataire
        ], 201);
    }
    public function update(Request $request, $id)
    {
        $vacataire = Vacataire::findOrFail($id);

        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'email' => 'required|email|unique:vacataires,email,' . $id,
            'cin' => 'required|string|unique:vacataires,cin,' . $id,
            'telephone' => 'nullable|string|max:20',
            'specialite' => 'nullable|string|max:255',
            'taux_horaire' => 'required|numeric|min:0',
        ]);

        $vacataire->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Vacataire modifié avec succès',
            'data' => $vacataire
        ]);
    }

    public function destroy($id)
    {
        $vacataire = Vacataire::findOrFail($id);

        $vacataire->delete();

        return response()->json([
            'success' => true,
            'message' => 'Vacataire supprimé avec succès'
        ]);
    }
}
