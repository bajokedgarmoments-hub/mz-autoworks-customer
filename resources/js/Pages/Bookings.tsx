import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmModal from '../Components/ConfirmModal';
import { PublicLayout } from '../Components/Layout';
import VehicleIcon from '../Components/VehicleIcon';
import { useFlash } from '../auth';
import { BookingItem } from '../data';

type Tab = 'active' | 'history';

export default function Bookings({ bookings }: { bookings: BookingItem[] }) {
    const flash = useFlash();
    const [tab, setTab] = useState<Tab>('active');
    const [ask, setAsk] = useState<{ kind: 'cancel' | 'delete'; id: number } | null>(null);

    const active = bookings.filter((b) => b.status === 'Pending' || b.status === 'Confirmed');
    const history = bookings.filter((b) => b.status === 'Completed' || b.status === 'Cancelled');
    const shown = tab === 'active' ? active : history;

    const confirmAsk = () => {
        if (!ask) return;
        if (ask.kind === 'cancel') router.patch(`/bookings/${ask.id}/cancel`, {}, { preserveScroll: true });
        else router.delete(`/bookings/${ask.id}`, { preserveScroll: true });
        setAsk(null);
    };

    return (
        <PublicLayout showFlash={false}>
            <Head title="My Bookings" />

            <div className="container" style={{ maxWidth: 800, paddingBottom: 56 }}>
                <div className="page-title">
                    <p className="eyebrow">Appointments</p>
                    <h2>My Bookings</h2>
                </div>

                {flash && <div className="alert alert-ok">{flash}</div>}

                <div className="tabs">
                    <button className={`tab ${tab === 'active' ? 'active' : ''}`} onClick={() => setTab('active')}>
                        Active <span>{active.length}</span>
                    </button>
                    <button className={`tab ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
                        History <span>{history.length}</span>
                    </button>
                </div>

                {shown.length === 0 ? (
                    <div className="card empty-box">
                        <h3>{tab === 'active' ? 'No active bookings' : 'No history yet'}</h3>
                        <p>
                            {tab === 'active'
                                ? 'Send an appointment request and it will show up here.'
                                : 'Completed and cancelled bookings will show up here.'}
                        </p>
                        <Link href="/book" className="btn">Book an Appointment</Link>
                    </div>
                ) : (
                    shown.map((b) => (
                        <div className="card booking" key={b.id}>
                            <div className="booking-main">
                                <span className="booking-icon"><VehicleIcon type={b.vehicleType} size={24} /></span>
                                <div>
                                    <h3>
                                        {b.service}
                                        <span className={`pill pill-${b.status}`}>{b.status}</span>
                                        {b.paid && <span className="pill pill-Paid">Paid in person</span>}
                                    </h3>
                                    <p>{b.vehicle} ({b.vehicleType})</p>
                                    <p>{b.date} at {b.time}</p>
                                    {b.notes && <p>Notes: {b.notes}</p>}
                                </div>
                            </div>
                            <div className="booking-actions">
                                {tab === 'active' ? (
                                    <button className="btn btn-outline btn-sm" onClick={() => setAsk({ kind: 'cancel', id: b.id })}>
                                        Cancel
                                    </button>
                                ) : (
                                    <button className="btn btn-danger btn-sm" onClick={() => setAsk({ kind: 'delete', id: b.id })}>
                                        Remove
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <ConfirmModal
                open={!!ask}
                title={ask?.kind === 'delete' ? 'Remove from history?' : 'Cancel booking?'}
                confirmText={ask?.kind === 'delete' ? 'Remove' : 'Cancel booking'}
                cancelText="Keep"
                danger
                onConfirm={confirmAsk}
                onCancel={() => setAsk(null)}
            >
                <p>
                    {ask?.kind === 'delete'
                        ? 'This will remove this booking from your list. The shop keeps its own records.'
                        : 'This will mark your booking as cancelled.'}
                </p>
            </ConfirmModal>
        </PublicLayout>
    );
}