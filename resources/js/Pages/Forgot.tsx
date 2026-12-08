import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Field from '../Components/Field';
import { AuthLayout } from '../Components/Layout';
import { useFlash, useResetLink } from '../auth';

export default function Forgot() {
    const flash = useFlash();
    const resetLink = useResetLink();
    const [identity, setIdentity] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (!identity.trim()) {
            setErrors({ identity: 'Email or contact number is required.' });
            return;
        }
        setErrors({});
        setBusy(true);
        router.post(
            '/forgot',
            { identity: identity.trim() },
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
            title="Forgot password?"
            subtitle="No worries. We'll help you get back into your account."
        >
            <Head title="Reset Password" />
            <h2>Reset Password</h2>
            <p className="sub">Enter your email or contact number to receive reset instructions.</p>
            {flash && <div className="alert alert-ok">{flash}</div>}
            {resetLink && (
                <div className="alert alert-ok">
                    Test mode: <a href={resetLink} className="link">Open the reset page</a>
                </div>
            )}
            <form onSubmit={submit} noValidate>
                <Field label="Email or contact number" required error={errors.identity}>
                    <input className="input" placeholder="name@email.com or 09XX XXX XXXX" value={identity} onChange={(e) => setIdentity(e.target.value)} />
                </Field>
                <button type="submit" className="btn btn-block" disabled={busy}>Send Reset Link</button>
            </form>
            <p className="auth-foot">
                <Link href="/login">Back to Login</Link>
            </p>
        </AuthLayout>
    );
}