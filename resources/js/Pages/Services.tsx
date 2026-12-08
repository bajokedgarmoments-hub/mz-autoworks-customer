import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '../Components/Layout';
import Thumb from '../Components/Thumb';
import { useBusiness } from '../auth';
import { Service } from '../data';

export default function Services({ services }: { services: Service[] }) {
    const business = useBusiness();
    const featured = services.find((s) => s.featured) ?? services[0];

    return (
        <PublicLayout>
            <Head title="Services" />

            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Services</p>
                        <h2>Our Services</h2>
                        <p>Services to protect and enhance your vehicle.</p>
                    </div>

                    {services.length === 0 && <div className="card empty-box"><p>No services are available right now.</p></div>}

                    <div className="grid-3">
                        {services.map((s) => (
                            <div className="card" key={s.id}>
                                <Thumb src={s.image} label={`Sample image — ${s.name}`} hint={s.name} />
                                <div className="card-body">
                                    <div className="title-row">
                                        <h3>{s.name}</h3>
                                        {s.featured && <span className="badge">★ Featured</span>}
                                    </div>
                                    <p>{s.desc}</p>
                                    <span className="price">{s.price}</span>
                                    <div>
                                        <Link href={`/book?service=${s.id}`} className="btn btn-outline btn-sm">
                                            Book This Service
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card help-strip" style={{ marginTop: 28 }}>
                        <div>
                            <h3>Not sure which service your vehicle needs?</h3>
                            <p>Send a booking request or call us and the team will help you choose. Pricing is shared when you inquire. Payment is made in person at the shop.</p>
                        </div>
                        <div className="help-actions">
                            <Link href="/book" className="btn">Book an Appointment</Link>
                            <a href={`tel:${business.phoneRaw}`} className="btn btn-outline">Call {business.phone}</a>
                        </div>
                    </div>
                </div>
            </section>

            {featured && (
                <section className="section section-alt">
                    <div className="container featured-row">
                        <Thumb className="rounded" src={featured.image} label={`Sample image — ${featured.name}`} hint={featured.name} />
                        <div>
                            <p className="eyebrow">Featured</p>
                            <h2>{featured.name}</h2>
                            <p className="muted" style={{ margin: '12px 0' }}>
                                {featured.desc} Details of the process and care are confirmed with you before service.
                            </p>
                            <p style={{ fontWeight: 700, marginBottom: 14 }}>{featured.price}</p>
                            <Link href={`/book?service=${featured.id}`} className="btn">Book This Service</Link>
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}