import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import Field from '../Components/Field';
import { AuthLayout } from '../Components/Layout';
import PasswordInput from '../Components/PasswordInput';
import { useFlash } from '../auth';

export default function Login() {
    const flash = useFlash();
    const [identity, setIdentity] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const err: Record<string, string> = {};
        if (!identity.trim()) err.identity = 'Email or contact number is required.';
        if (!password) err.password = 'Password is required.';
        setErrors(err);
        if (Object.keys(err).length) return;

        setBusy(true);
        router.post(
            '/login',
            { identity: identity.trim(), password, remember },
            {
                onError: (errs) => setErrors(errs),
                onFinish: () => setBusy(false),
            },
        );
    };

    return (
        <AuthLayout
            eyebrow="Customer Account"
            title="Welcome back."
            subtitle="Log in to your account to view services and book your next appointment."
        >
            <Head title="Customer Login" />
            <h2>Customer Login</h2>
            <p className="sub">Existing customer? Log in to continue.</p>
            {flash && <div className="alert alert-ok">{flash}</div>}
            {errors.form && <div className="alert alert-err">{errors.form}</div>}
            <form onSubmit={submit} noValidate>
                <Field label="Email or contact number" required error={errors.identity}>
                    <input className="input" placeholder="name@email.com or 09XX XXX XXXX" value={identity} onChange={(e) => setIdentity(e.target.value)} />
                </Field>
                <Field label="Password" required error={errors.password}>
                    <PasswordInput value={password} onChange={setPassword} placeholder="Enter your password" />
                </Field>
                <div className="row-between">
                    <label className="check">
                        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                        Remember me
                    </label>
                    <Link href="/forgot" className="link">Forgot password?</Link>
                </div>
                <button type="submit" className="btn btn-block" disabled={busy}>Login</button>
            </form>
            <p className="auth-foot">
                Don't have an account? <Link href="/register">Register</Link>
            </p>
        </AuthLayout>
    );
}