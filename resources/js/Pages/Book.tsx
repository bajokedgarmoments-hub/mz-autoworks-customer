import { Head, router } from '@inertiajs/react';
import { Check, Wallet } from 'lucide-react';
import { FormEvent, useState } from 'react';
import ConfirmModal from '../Components/ConfirmModal';
import Field from '../Components/Field';
import { PublicLayout } from '../Components/Layout';
import VehicleIcon from '../Components/VehicleIcon';
import { useAuthUser } from '../auth';
import { Service, timeSlots, vehicleTypes } from '../data';
import { isEmail, isPhMobile, todayLocal } from '../format';

export default function Book({ services }: { services: Service[] }) {
    const user = useAuthUser();
    const preService = new URLSearchParams(window.location.search).get('service') ?? '';
    const today = todayLocal();

    const emptyForm = {
        fullName: user?.name ?? '',
        contact: user?.contact ?? '',
        email: user?.email ?? '',
        vehicle: '',
        vehicleType: '',
        service: services.some((s) => s.id === preService) ? preService : '',
        date: '',
        time: '',
        notes: '',
    };

    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [done, setDone] = useState(false);
    const [busy, setBusy] = useState(false);

    const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const isPast = (minutes: number) => form.date === today && minutes <= nowMinutes;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const err: Record<string, string> = {};
        if (!form.fullName.trim()) err.fullName = 'Full name is required.';
        if (!form.contact.trim()) err.contact = 'Contact number is required.';
        else if (!isPhMobile(form.contact)) err.contact = 'Enter a valid mobile number (09XX XXX XXXX).';
        if (form.email.trim() && !isEmail(form.email)) err.email = 'Enter a valid email address.';
        if (!form.vehicle.trim()) err.vehicle = 'Vehicle brand and model is required.';
        if (!form.vehicleType) err.vehicleType = 'Please select a vehicle type.';
        if (!form.service) err.service = 'Please select a service.';
        if (!form.date) err.date = 'Preferred date is required.';
        else if (form.date < today) err.date = 'Please choose today or a future date.';
        if (!form.time) err.time = 'Preferred time is required.';
        setErrors(err);
        if (Object.keys(err).length) return;

        setBusy(true);
        router.post(
            '/book',
            {
                fullName: form.fullName.trim(),
                contact: form.contact.trim(),
                email: form.email.trim(),
                vehicle: form.vehicle.trim(),
                vehicleType: form.vehicleType,
                service: form.service,
                date: form.date,
                time: form.time,
                notes: form.notes.trim(),
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setDone(true);
                    setErrors({});
                    setForm({ ...emptyForm, service: '' });
                },
                onError: (errs) => setErrors(errs),
                onFinish: () => setBusy(false),
            },
        );
    };

    return (
        <PublicLayout showFlash={false}>
            <Head title="Book an Appointment" />

            <div className="container book-wrap">
                <div>
                    <p className="eyebrow">Appointment</p>
                    <h2>Book Your Appointment</h2>
                    <p className="muted" style={{ margin: '8px 0 22px', fontSize: '0.88rem' }}>
                        Fill in the form below. Fields marked <span className="req">*</span> are required. Requests are
                        subject to confirmation by MZ Autoworks.
                    </p>

                    <form onSubmit={submit} noValidate>
                        <Field label="Full name" required error={errors.fullName}>
                            <input className="input" placeholder="Juan Dela Cruz" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} />
                        </Field>
                        <Field label="Contact number" required error={errors.contact}>
                            <input className="input" placeholder="09XX XXX XXXX" value={form.contact} onChange={(e) => set('contact', e.target.value)} />
                        </Field>
                        <Field label="Email address (optional)" error={errors.email}>
                            <input className="input" type="email" placeholder="name@email.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                        </Field>
                        <Field label="Vehicle brand and model" required error={errors.vehicle}>
                            <input className="input" placeholder="Toyota Fortuner" value={form.vehicle} onChange={(e) => set('vehicle', e.target.value)} />
                        </Field>

                        <div className="field">
                            <span className="field-label">Vehicle type <span className="req">*</span></span>
                            <div className="vehicle-grid">
                                {vehicleTypes.map((v) => (
                                    <button
                                        type="button"
                                        key={v}
                                        className={`vehicle-opt ${form.vehicleType === v ? 'active' : ''}`}
                                        onClick={() => set('vehicleType', v)}
                                    >
                                        <VehicleIcon type={v} size={22} />
                                        {v}
                                    </button>
                                ))}
                            </div>
                            {errors.vehicleType && <span className="field-error">{errors.vehicleType}</span>}
                        </div>

                        <Field label="Preferred service" required error={errors.service}>
                            <select className="select" value={form.service} onChange={(e) => set('service', e.target.value)}>
                                <option value="">Select...</option>
                                {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </Field>
                        <div className="form-row">
                            <Field label="Preferred date" required error={errors.date}>
                                <input className="input" type="date" min={today} value={form.date} onChange={(e) => set('date', e.target.value)} />
                            </Field>
                            <Field label="Preferred time" required error={errors.time}>
                                <select className="select" value={form.time} onChange={(e) => set('time', e.target.value)}>
                                    <option value="">Select...</option>
                                    {timeSlots.map((t) => (
                                        <option key={t.value} value={t.value} disabled={isPast(t.minutes)}>{t.label}</option>
                                    ))}
                                </select>
                            </Field>
                        </div>
                        <p className="muted" style={{ fontSize: '0.8rem', margin: '-6px 0 14px' }}>
                            Open 8:00 AM to 6:00 PM. If a time is full, please choose another one.
                        </p>
                        <Field label="Additional notes (optional)" error={errors.notes}>
                            <textarea className="textarea" value={form.notes} onChange={(e) => set('notes', e.target.value)} />
                        </Field>
                        <div className="pay-note">
                            <Wallet size={18} />
                            <span>No online payment. Booking is free. You pay in person at the shop when your service is done.</span>
                        </div>
                        <button type="submit" className="btn btn-block" disabled={busy}>Submit Booking</button>
                    </form>
                </div>

                <aside className="card side-card">
                    <p className="eyebrow">How it works</p>
                    <h3>Request first, confirm later</h3>
                    <p>
                        Send your appointment request using the form. MZ Autoworks will contact you to confirm your
                        schedule. You will get a notification when it is confirmed.
                    </p>
                </aside>
            </div>

            <ConfirmModal
                open={done}
                title="Request sent!"
                confirmText="View my bookings"
                cancelText="Close"
                onConfirm={() => router.visit('/bookings')}
                onCancel={() => setDone(false)}
            >
                <div className="success-pop">
                    <span className="success-ring"><Check size={34} /></span>
                </div>
                <p>
                    Your appointment request was submitted. MZ Autoworks will confirm your schedule and you will see it
                    in your notifications.
                </p>
            </ConfirmModal>
        </PublicLayout>
    );
}