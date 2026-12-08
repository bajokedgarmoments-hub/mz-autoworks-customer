import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Field from '../Components/Field';
import { AuthLayout } from '../Components/Layout';
import PasswordInput from '../Components/PasswordInput';
import { isEmail, isPhMobile } from '../format';

export default function Register() {
    const [form, setForm] = useState({ name: '', contact: '', email: '', password: '', confirm: '' });
    const [agree, setAgree] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);
    const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const err: Record<string, string> = {};
        if (!form.name.trim()) err.name = 'Full name is required.';
        if (!form.contact.trim()) err.contact = 'Contact number is required.';
        else if (!isPhMobile(form.contact)) err.contact = 'Enter a valid mobile number (09XX XXX XXXX).';
        if (form.email.trim() && !isEmail(form.email)) err.email = 'Enter a valid email address.';
        if (form.password.length < 8) err.password = 'Password must be at least 8 characters.';
        if (form.confirm !== form.password) err.confirm = 'Passwords do not match.';
        if (!agree) err.agree = 'You must agree to the Terms and Privacy Policy.';
        setErrors(err);
        if (Object.keys(err).length) return;

        setBusy(true);
        router.post(
            '/register',
            {
                name: form.name.trim(),
                contact: form.contact.trim(),
                email: form.email.trim(),
                password: form.password,
                confirm: form.confirm,
                agree: true,
            },
            {
                onError: (errs) => setErrors(errs),
                onFinish: () => setBusy(false),
            },
        );
    };

    return (
        <AuthLayout
            showBack
            eyebrow="New Customer"
            title="Create your account."
            subtitle="Create an account to view your services and book appointments with MZ Autoworks."
        >
            <Head title="Create Account" />
            <h2>Create Account</h2>
            <p className="sub">New customer? Fill in the details below. Fields marked * are required.</p>
            {errors.form && <div className="alert alert-err">{errors.form}</div>}
            <form onSubmit={submit} noValidate>
                <Field label="Full name" required error={errors.name}>
                    <input className="input" placeholder="Juan Dela Cruz" value={form.name} onChange={(e) => set('name', e.target.value)} />
                </Field>
                <Field label="Contact number" required error={errors.contact}>
                    <input className="input" placeholder="09XX XXX XXXX" value={form.contact} onChange={(e) => set('contact', e.target.value)} />
                </Field>
                <Field label="Email address" error={errors.email}>
                    <input className="input" type="email" placeholder="name@email.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </Field>
                <Field label="Password" required error={errors.password}>
                    <PasswordInput value={form.password} onChange={(v) => set('password', v)} placeholder="At least 8 characters" />
                </Field>
                <Field label="Confirm password" required error={errors.confirm}>
                    <PasswordInput value={form.confirm} onChange={(v) => set('confirm', v)} placeholder="Re-enter your password" />
                </Field>
                <div style={{ marginBottom: 16 }}>
                    <label className="check">
                        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                        I agree to the Terms and Privacy Policy <span className="req">*</span>
                    </label>
                    {errors.agree && <span className="field-error">{errors.agree}</span>}
                </div>
                <button type="submit" className="btn btn-block" disabled={busy}>Create Account</button>
            </form>
            <p className="auth-foot">
                Already have an account? <Link href="/login">Login</Link>
            </p>
        </AuthLayout>
    );
}