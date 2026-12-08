<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Support\Clean;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AccountController extends Controller
{
    public function show(Request $request): Response
    {
        $mine = Booking::where('user_id', $request->user()->id)->where('hidden_by_customer', false);

        return Inertia::render('Account', [
            'stats' => [
                'total' => (clone $mine)->count(),
                'active' => (clone $mine)->whereIn('status', ['Pending', 'Confirmed'])->count(),
                'completed' => (clone $mine)->where('status', 'Completed')->count(),
            ],
        ]);
    }

    public function profile(Request $request): RedirectResponse
    {
        $user = $request->user();

        $request->merge([
            'contact' => Clean::phone($request->input('contact')),
            'email' => Clean::email($request->input('email')),
        ]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'contact' => ['required', 'regex:/^09\d{9}$/', Rule::unique('users', 'contact')->ignore($user->id)],
            'email' => ['nullable', 'email:rfc', 'max:150', Rule::unique('users', 'email')->ignore($user->id)],
        ], [
            'name.required' => 'Full name is required.',
            'contact.required' => 'Contact number is required.',
            'contact.regex' => 'Enter a valid mobile number (09XX XXX XXXX).',
            'contact.unique' => 'Another account already uses this contact number.',
            'email.email' => 'Enter a valid email address.',
            'email.unique' => 'Another account already uses this email.',
        ]);

        $user->update([
            'name' => trim($data['name']),
            'contact' => $data['contact'],
            'email' => $data['email'] ?? null,
        ]);

        return back()->with('success', 'Profile updated.');
    }

    public function password(Request $request): RedirectResponse
    {
        $user = $request->user();

        $data = $request->validate([
            'current' => ['required', 'string'],
            'next' => ['required', 'string', 'min:8', 'max:100'],
            'confirm' => ['required', 'same:next'],
        ], [
            'current.required' => 'Current password is required.',
            'next.required' => 'New password is required.',
            'next.min' => 'New password must be at least 8 characters.',
            'confirm.required' => 'Please confirm your new password.',
            'confirm.same' => 'Passwords do not match.',
        ]);

        if (! Hash::check($data['current'], $user->password)) {
            return back()->withErrors(['current' => 'Current password is incorrect.']);
        }

        $user->password = $data['next'];
        $user->save();

        return back()->with('success', 'Password changed.');
    }

    public function destroy(Request $request): RedirectResponse
    {
        $user = $request->user();

        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        // Bookings stay in the shop records (user_id becomes empty).
        $user->delete();

        return redirect('/login');
    }
}