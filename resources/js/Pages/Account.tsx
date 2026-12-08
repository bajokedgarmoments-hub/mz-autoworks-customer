import { Head, router } from '@inertiajs/react';
import {
    Bell,
    BellRing,
    ChevronRight,
    ClipboardList,
    Headphones,
    KeyRound,
    LogOut,
    Moon,
    Pencil,
    ShieldCheck,
    Sun,
    Trash2,
} from 'lucide-react';
import { ReactNode, useState } from 'react';
import ConfirmModal from '../Components/ConfirmModal';
import Field from '../Components/Field';
import { PublicLayout } from '../Components/Layout';
import PasswordInput from '../Components/PasswordInput';
import { getNotify, getTheme, setNotify, setTheme, useAuthUser, useUnread } from '../auth';
import { AccountStats } from '../data';
import { isEmail, isPhMobile } from '../format';

type ModalName = null | 'logout' | 'delete' | 'terms' | 'privacy' | 'profile' | 'password';

function Row({
    icon,
    label,
    hint,
    onClick,
    danger = false,
}: {
    icon: ReactNode;
    label: string;
    hint?: string;
    onClick: () => void;
    danger?: boolean;
}) {
    return (
        <button className={`setting-row ${danger ? 'danger' : ''}`} onClick={onClick}>
            <span className="setting-left">
                {icon}
                <span>
                    {label}
                    {hint && <small>{hint}</small>}
                </span>
            </span>
            {!danger && <ChevronRight size={18} />}
        </button>
    );
}

export default function Account({ stats }: { stats: AccountStats }) {
    const user = useAuthUser();
    const unread = useUnread();
    const [light, setLight] = useState(getTheme() === 'light');
    const [notify, setNotifyState] = useState(getNotify());
    const [modal, setModal] = useState<ModalName>(null);

    const [profile, setProfile] = useState({ name: user?.name ?? '', contact: user?.contact ?? '', email: user?.email ?? '' });
    const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!user) return null;

    const initials = user.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

    const close = () => {
        setModal(null);
        setErrors({});
    };

    const toggleTheme = () => {
        const next = !light;
        setLight(next);
        setTheme(next ? 'light' : 'dark');
    };

    const toggleNotify = () => {
        const next = !notify;
        setNotifyState(next);
        setNotify(next);
    };

    const openProfile = () => {
        setProfile({ name: user.name, contact: user.contact, email: user.email });
        setErrors({});
        setModal('profile');
    };

    const openPassword = () => {
        setPw({ current: '', next: '', confirm: '' });
        setErrors({});
        setModal('password');
    };

    const saveProfile = () => {
        const err: Record<string, string> = {};
        if (!profile.name.trim()) err.name = 'Full name is required.';
        if (!profile.contact.trim()) err.contact = 'Contact number is required.';
        else if (!isPhMobile(profile.contact)) err.contact = 'Enter a valid mobile number (09XX XXX XXXX).';
        if (profile.email.trim() && !isEmail(profile.email)) err.email = 'Enter a valid email address.';
        setErrors(err);
        if (Object.keys(err).length) return;

        router.patch(
            '/account/profile',
            { name: profile.name.trim(), contact: profile.contact.trim(), email: profile.email.trim() },
            {
                preserveScroll: true,
                onSuccess: () => close(),
                onError: (errs) => setErrors(errs),
            },
        );
    };

    const savePassword = () => {
        const err: Record<string, string> = {};
        if (!pw.current) err.current = 'Current password is required.';
        if (pw.next.length < 8) err.next = 'New password must be at least 8 characters.';
        if (pw.confirm !== pw.next) err.confirm = 'Passwords do not match.';
        setErrors(err);
        if (Object.keys(err).length) return;

        router.patch('/account/password', pw, {
            preserveScroll: true,
            onSuccess: () => {
                setPw({ current: '', next: '', confirm: '' });
                close();
            },
            onError: (errs) => setErrors(errs),
        });
    };

    const logout = () => {
        router.post('/logout');
    };

    const removeAccount = () => {
        router.delete('/account');
    };

    return (
        <PublicLayout>
            <Head title="Settings" />
            <div className="account">
                <div className="card profile-card">
                    <div className="avatar">{initials}</div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem' }}>{user.name}</h3>
                        <p className="muted">{user.email || user.contact}</p>
                        <p className="muted">Customer account</p>
                    </div>
                </div>

                <div className="stat-row">
                    <div className="card stat-box"><strong>{stats?.total ?? 0}</strong><span>Total bookings</span></div>
                    <div className="card stat-box"><strong>{stats?.active ?? 0}</strong><span>Active</span></div>
                    <div className="card stat-box"><strong>{stats?.completed ?? 0}</strong><span>Services done</span></div>
                </div>

                <p className="group-title">Account</p>
                <div className="card">
                    <Row icon={<Pencil size={20} />} label="Edit profile" hint="Name, contact number, email" onClick={openProfile} />
                    <Row icon={<KeyRound size={20} />} label="Change password" onClick={openPassword} />
                    <Row icon={<ClipboardList size={20} />} label="My bookings" hint="Active bookings and service history" onClick={() => router.visit('/bookings')} />
                    <Row
                        icon={<BellRing size={20} />}
                        label="Notifications"
                        hint={unread > 0 ? `${unread} unread` : 'No new notifications'}
                        onClick={() => router.visit('/notifications')}
                    />
                </div>

                <p className="group-title">Appearance</p>
                <div className="card">
                    <div className="setting-row">
                        <span className="setting-left">
                            {light ? <Sun size={20} /> : <Moon size={20} />}
                            <span>
                                Light mode
                                <small>Dark theme is the default</small>
                            </span>
                        </span>
                        <button
                            className={`switch ${light ? 'on' : ''}`}
                            onClick={toggleTheme}
                            aria-label="Toggle light mode"
                            role="switch"
                            aria-checked={light}
                        />
                    </div>
                </div>

                <p className="group-title">Notifications</p>
                <div className="card">
                    <div className="setting-row">
                        <span className="setting-left">
                            <Bell size={20} />
                            <span>
                                Booking updates
                                <small>Sound, vibration and a bell badge when your booking is confirmed</small>
                            </span>
                        </span>
                        <button
                            className={`switch ${notify ? 'on' : ''}`}
                            onClick={toggleNotify}
                            aria-label="Toggle notifications"
                            role="switch"
                            aria-checked={notify}
                        />
                    </div>
                </div>

                <p className="group-title">Support</p>
                <div className="card">
                    <Row icon={<Headphones size={20} />} label="Contact MZ Autoworks" onClick={() => router.visit('/contact')} />
                    <Row icon={<ShieldCheck size={20} />} label="Terms of Service" onClick={() => setModal('terms')} />
                    <Row icon={<ShieldCheck size={20} />} label="Privacy Policy" onClick={() => setModal('privacy')} />
                </div>

                <p className="group-title">Session</p>
                <div className="card">
                    <Row icon={<LogOut size={20} />} label="Log out" onClick={() => setModal('logout')} danger />
                    <Row icon={<Trash2 size={20} />} label="Delete account" onClick={() => setModal('delete')} danger />
                </div>

                <p className="version">MZ Autoworks v1.1.0</p>
            </div>

            <ConfirmModal open={modal === 'profile'} title="Edit profile" confirmText="Save" onConfirm={saveProfile} onCancel={close}>
                <div style={{ marginTop: 10 }}>
                    <Field label="Full name" required error={errors.name}>
                        <input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                    </Field>
                    <Field label="Contact number" required error={errors.contact}>
                        <input className="input" value={profile.contact} onChange={(e) => setProfile({ ...profile, contact: e.target.value })} />
                    </Field>
                    <Field label="Email address" error={errors.email}>
                        <input className="input" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                    </Field>
                </div>
            </ConfirmModal>

            <ConfirmModal open={modal === 'password'} title="Change password" confirmText="Update" onConfirm={savePassword} onCancel={close}>
                <div style={{ marginTop: 10 }}>
                    <Field label="Current password" required error={errors.current}>
                        <PasswordInput value={pw.current} onChange={(v) => setPw({ ...pw, current: v })} />
                    </Field>
                    <Field label="New password" required error={errors.next}>
                        <PasswordInput value={pw.next} onChange={(v) => setPw({ ...pw, next: v })} placeholder="At least 8 characters" />
                    </Field>
                    <Field label="Confirm new password" required error={errors.confirm}>
                        <PasswordInput value={pw.confirm} onChange={(v) => setPw({ ...pw, confirm: v })} />
                    </Field>
                </div>
            </ConfirmModal>

            <ConfirmModal open={modal === 'logout'} title="Log out?" confirmText="Log out" danger onConfirm={logout} onCancel={close}>
                <p>Are you sure you want to log out of your account?</p>
            </ConfirmModal>

            <ConfirmModal open={modal === 'delete'} title="Delete account?" confirmText="Delete" danger onConfirm={removeAccount} onCancel={close}>
                <p>This will permanently delete your account. The shop keeps its booking records. This cannot be undone.</p>
            </ConfirmModal>

            <ConfirmModal open={modal === 'terms'} title="Terms of Service" cancelText="Close" onCancel={close}>
                <p>
                    Placeholder text. The final Terms of Service of MZ Autoworks will be added here before the website
                    goes live.
                </p>
            </ConfirmModal>

            <ConfirmModal open={modal === 'privacy'} title="Privacy Policy" cancelText="Close" onCancel={close}>
                <p>
                    Placeholder text. The final Privacy Policy of MZ Autoworks will be added here before the website
                    goes live.
                </p>
            </ConfirmModal>
        </PublicLayout>
    );
}