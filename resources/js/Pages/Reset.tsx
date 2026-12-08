import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Field from '../Components/Field';
import { AuthLayout } from '../Components/Layout';
import PasswordInput from '../Components/PasswordInput';

export default function Reset({ token, valid }: { token: string; valid: boolean }) {
    const [form, setForm] = useState({ password: '', confirm: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const err: Record<string, string> = {};
        if (form.password.length < 8) err.password = 'Password must be at least 8 characters.';
        if (form.confirm !== form.password) err.confirm = 'Passwords do not match.';
        setErrors(err);
        if (Object.keys(err).length) return;

        setBusy(true);
        router.post(
            '/reset',
            { token, password: form.password, confirm: form.confirm },
            {
                onError: (errs) => setErrors(errs),
                onFinish: () => setBusy(false),
            },
        );
    };

    return (
        <AuthLayout
            showBack
            eyebrow="Account Help"
            title="Choose a new password."
            subtitle="Pick a password you will remember. You can log in right after."
        >
            <Head title="New Password" />
            <h2>New Password</h2>
            {!valid ? (
                <>
                    <div className="alert alert-err">This reset link is invalid or has expired. Please request a new one.</div>
                    <p className="auth-foot">
                        <Link href="/forgot">Request a new link</Link>
                    </p>
                </>
            ) : (
                <>
                    <p className="sub">Enter your new password below.</p>
                    {errors.form && <div className="alert alert-err">{errors.form}</div>}
                    <form onSubmit={submit} noValidate>
                        <Field label="New password" required error={errors.password}>
                            <PasswordInput value={form.password} onChange={(v) => setForm({ ...form, password: v })} placeholder="At least 8 characters" />
                        </Field>
                        <Field label="Confirm new password" required error={errors.confirm}>
                            <PasswordInput value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} placeholder="Re-enter your password" />
                        </Field>
                        <button type="submit" className="btn btn-block" disabled={busy}>Update Password</button>
                    </form>
                    <p className="auth-foot">
                        <Link href="/login">Back to Login</Link>
                    </p>
                </>
            )}
        </AuthLayout>
    );
}