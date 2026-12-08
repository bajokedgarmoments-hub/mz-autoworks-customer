<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\Clean;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AuthController extends Controller
{
    public function login(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'identity' => ['required', 'string', 'max:150'],
            'password' => ['required', 'string'],
        ], [
            'identity.required' => 'Email or contact number is required.',
            'password.required' => 'Password is required.',
        ]);

        $user = $this->findCustomer($data['identity']);

        if (! $user) {
            return back()->withErrors(['form' => 'No account found. Please register first.']);
        }

        if (! Hash::check($data['password'], $user->password)) {
            return back()->withErrors(['form' => 'Incorrect password.']);
        }

        Auth::login($user, $request->boolean('remember'));
        $request->session()->regenerate();

        return redirect()->intended('/home');
    }

    public function register(Request $request): RedirectResponse
    {
        $request->merge([
            'contact' => Clean::phone($request->input('contact')),
            'email' => Clean::email($request->input('email')),
        ]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'contact' => ['required', 'regex:/^09\d{9}$/', 'unique:users,contact'],
            'email' => ['nullable', 'email:rfc', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:100'],
            'confirm' => ['required', 'same:password'],
            'agree' => ['accepted'],
        ], [
            'name.required' => 'Full name is required.',
            'contact.required' => 'Contact number is required.',
            'contact.regex' => 'Enter a valid mobile number (09XX XXX XXXX).',
            'contact.unique' => 'An account with this contact number already exists.',
            'email.email' => 'Enter a valid email address.',
            'email.unique' => 'An account with this email already exists.',
            'password.required' => 'Password is required.',
            'password.min' => 'Password must be at least 8 characters.',
            'confirm.required' => 'Please re-enter your password.',
            'confirm.same' => 'Passwords do not match.',
            'agree.accepted' => 'You must agree to the Terms and Privacy Policy.',
        ]);

        $user = User::create([
            'name' => trim($data['name']),
            'contact' => $data['contact'],
            'email' => $data['email'] ?? null,
            'password' => $data['password'],
            'role' => 'customer',
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect('/home');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }

    public function forgot(Request $request): RedirectResponse
    {
        $request->validate([
            'identity' => ['required', 'string', 'max:150'],
        ], [
            'identity.required' => 'Email or contact number is required.',
        ]);

        $flash = [
            'success' => 'If an account exists for that email or number, reset instructions have been sent.',
        ];

        $user = $this->findCustomer($request->input('identity'));

        if ($user) {
            DB::table('password_resets')->where('user_id', $user->id)->delete();

            $token = Str::random(48);

            DB::table('password_resets')->insert([
                'user_id' => $user->id,
                'token_hash' => hash('sha256', $token),
                'expires_at' => now()->addMinutes(60),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $link = url('/reset/'.$token);

            // No SMS/email service yet: the link is always written to storage/logs/laravel.log.
            Log::info('MZ Autoworks password reset link for user #'.$user->id.': '.$link);

            if ($user->email) {
                try {
                    Mail::raw(
                        "Hello {$user->name},\n\nUse this link to reset your MZ Autoworks password (valid for 60 minutes):\n{$link}\n\nIf you did not ask for this, you can ignore this message.",
                        function ($message) use ($user) {
                            $message->to($user->email)->subject('Reset your MZ Autoworks password');
                        },
                    );
                } catch (\Throwable $e) {
                    Log::warning('Could not send reset email: '.$e->getMessage());
                }
            }

            // Demo helper: shows the link on screen while APP_DEBUG=true. Turn APP_DEBUG off for real use.
            if (config('app.debug')) {
                $flash['reset_link'] = $link;
            }
        }

        return back()->with($flash);
    }

    public function showReset(string $token): Response
    {
        return Inertia::render('Reset', [
            'token' => $token,
            'valid' => $this->resetRecord($token) !== null,
        ]);
    }

    public function reset(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'max:100'],
            'confirm' => ['required', 'same:password'],
        ], [
            'password.required' => 'Password is required.',
            'password.min' => 'Password must be at least 8 characters.',
            'confirm.required' => 'Please re-enter your password.',
            'confirm.same' => 'Passwords do not match.',
        ]);

        $record = $this->resetRecord($data['token']);
        $user = $record ? User::find($record->user_id) : null;

        if (! $user) {
            return back()->withErrors(['form' => 'This reset link is invalid or has expired. Please request a new one.']);
        }

        $user->password = $data['password'];
        $user->save();

        DB::table('password_resets')->where('user_id', $user->id)->delete();

        return redirect('/login')->with('success', 'Password updated. You can now log in.');
    }

    private function findCustomer(string $identity): ?User
    {
        $identity = trim($identity);
        $query = User::where('role', 'customer');

        if (str_contains($identity, '@')) {
            return $query->where('email', Str::lower($identity))->first();
        }

        return $query->where('contact', Clean::phone($identity))->first();
    }

    private function resetRecord(string $token): ?object
    {
        return DB::table('password_resets')
            ->where('token_hash', hash('sha256', $token))
            ->where('expires_at', '>', now())
            ->first();
    }
}