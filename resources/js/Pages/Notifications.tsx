import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmModal from '../Components/ConfirmModal';
import { PublicLayout } from '../Components/Layout';
import { useFlash } from '../auth';
import { NoticeItem } from '../data';

export default function Notifications({ notices }: { notices: NoticeItem[] }) {
    const flash = useFlash();
    const [askClear, setAskClear] = useState(false);
    const unread = notices.filter((n) => !n.read).length;

    const open = (n: NoticeItem) => {
        if (!n.read) router.patch(`/notifications/${n.id}/read`, {}, { preserveScroll: true });
    };

    const clearAll = () => {
        router.delete('/notifications', { preserveScroll: true });
        setAskClear(false);
    };

    return (
        <PublicLayout showFlash={false}>
            <Head title="Notifications" />

            <div className="container" style={{ maxWidth: 800, paddingBottom: 56 }}>
                <div className="page-title">
                    <p className="eyebrow">Updates</p>
                    <h2>Notifications</h2>
                </div>

                {flash && <div className="alert alert-ok">{flash}</div>}

                {notices.length > 0 && (
                    <div className="row-actions">
                        <button
                            className="btn btn-outline btn-sm"
                            disabled={unread === 0}
                            onClick={() => router.post('/notifications/read-all', {}, { preserveScroll: true })}
                        >
                            Mark all as read
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => setAskClear(true)}>Clear all</button>
                    </div>
                )}

                {notices.length === 0 ? (
                    <div className="card empty-box">
                        <h3>No notifications yet</h3>
                        <p>When MZ Autoworks confirms or updates your booking, you will see it here.</p>
                        <Link href="/book" className="btn">Book an Appointment</Link>
                    </div>
                ) : (
                    notices.map((n) => (
                        <div key={n.id} className={`card notice ${n.read ? 'read' : 'unread'}`} onClick={() => open(n)}>
                            <span className="notice-dot" />
                            <div>
                                <h3>{n.title}</h3>
                                <p>{n.message}</p>
                                <small>{n.when}</small>
                            </div>
                        </div>
                    ))
                )}

                {notices.length > 0 && (
                    <p style={{ textAlign: 'center', marginTop: 18 }}>
                        <Link href="/bookings" className="link">View my bookings</Link>
                    </p>
                )}
            </div>

            <ConfirmModal open={askClear} title="Clear all notifications?" confirmText="Clear all" danger onConfirm={clearAll} onCancel={() => setAskClear(false)}>
                <p>This removes every notification from your list.</p>
            </ConfirmModal>
        </PublicLayout>
    );
}