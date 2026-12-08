<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Notice;
use App\Models\Service;
use App\Support\Clean;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public const OPEN = '08:00';
    public const CLOSE = '18:00';
    public const PER_SLOT = 2; // max active bookings at the same date and time

    public const VEHICLE_TYPES = ['Sedan', 'SUV', 'Pickup', 'Van', 'Hatchback', 'Motorcycle', 'Other'];

    public function index(Request $request): Response
    {
        $items = Booking::where('user_id', $request->user()->id)
            ->where('hidden_by_customer', false)
            ->orderByDesc('id')
            ->get()
            ->map(fn (Booking $b) => $b->toCustomerArray())
            ->all();

        return Inertia::render('Bookings', ['bookings' => $items]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->merge([
            'contact' => Clean::phone($request->input('contact')),
            'email' => Clean::email($request->input('email')),
        ]);

        $data = $request->validate([
            'fullName' => ['required', 'string', 'max:120'],
            'contact' => ['required', 'regex:/^09\d{9}$/'],
            'email' => ['nullable', 'email:rfc', 'max:150'],
            'vehicle' => ['required', 'string', 'max:120'],
            'vehicleType' => ['required', Rule::in(self::VEHICLE_TYPES)],
            'service' => ['required', 'string'],
            'date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
            'time' => ['required', 'date_format:H:i'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ], [
            'fullName.required' => 'Full name is required.',
            'contact.required' => 'Contact number is required.',
            'contact.regex' => 'Enter a valid mobile number (09XX XXX XXXX).',
            'email.email' => 'Enter a valid email address.',
            'vehicle.required' => 'Vehicle brand and model is required.',
            'vehicleType.required' => 'Please select a vehicle type.',
            'vehicleType.in' => 'Please select a valid vehicle type.',
            'service.required' => 'Please select a service.',
            'date.required' => 'Preferred date is required.',
            'date.date_format' => 'Enter a valid date.',
            'date.after_or_equal' => 'Please choose today or a future date.',
            'time.required' => 'Preferred time is required.',
            'time.date_format' => 'Enter a valid time.',
        ]);

        $service = Service::where('slug', $data['service'])->where('active', true)->first();

        if (! $service) {
            return back()->withErrors(['service' => 'Please select an available service.']);
        }

        if ($data['time'] < self::OPEN || $data['time'] > self::CLOSE) {
            return back()->withErrors(['time' => 'Please choose a time between 8:00 AM and 6:00 PM.']);
        }

        $when = Carbon::createFromFormat('Y-m-d H:i', $data['date'].' '.$data['time']);

        if ($when->isPast()) {
            return back()->withErrors(['time' => 'That time has already passed. Please choose a later time.']);
        }

        $slot = Booking::whereDate('scheduled_date', $data['date'])
            ->where('scheduled_time', $data['time'].':00')
            ->whereIn('status', ['Pending', 'Confirmed']);

        if ((clone $slot)->where('user_id', $request->user()->id)->exists()) {
            return back()->withErrors(['time' => 'You already have a booking at that date and time.']);
        }

        if ((clone $slot)->count() >= self::PER_SLOT) {
            return back()->withErrors(['time' => 'That time slot is already full. Please choose a different time.']);
        }

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'service_id' => $service->id,
            'service_name' => $service->name,
            'full_name' => trim($data['fullName']),
            'contact' => $data['contact'],
            'email' => $data['email'] ?? null,
            'vehicle' => trim($data['vehicle']),
            'vehicle_type' => $data['vehicleType'],
            'scheduled_date' => $data['date'],
            'scheduled_time' => $data['time'].':00',
            'notes' => $data['notes'] ?? null,
            'status' => 'Pending',
        ]);

        Notice::create([
            'user_id' => $request->user()->id,
            'booking_id' => $booking->id,
            'title' => 'Request received',
            'message' => "We received your {$service->name} request for {$booking->dateLabel()} at {$booking->timeLabel()}. We will confirm it soon. Payment is made in person at the shop.",
        ]);

        return back()->with('success', 'Your appointment request was submitted.');
    }

    public function cancel(Request $request, Booking $booking): RedirectResponse
    {
        $this->own($request, $booking);

        if (in_array($booking->status, ['Pending', 'Confirmed'], true)) {
            $booking->update(['status' => 'Cancelled']);
        }

        return back()->with('success', 'Booking cancelled.');
    }

    public function destroy(Request $request, Booking $booking): RedirectResponse
    {
        $this->own($request, $booking);

        // The shop keeps its records: the booking is only hidden from the customer's list.
        $booking->update([
            'hidden_by_customer' => true,
            'status' => in_array($booking->status, ['Pending', 'Confirmed'], true) ? 'Cancelled' : $booking->status,
        ]);

        return back()->with('success', 'Booking removed from your list.');
    }

    private function own(Request $request, Booking $booking): void
    {
        abort_unless($booking->user_id === $request->user()->id, 403);
    }
}