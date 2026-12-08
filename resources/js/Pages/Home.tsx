import { Head, Link } from '@inertiajs/react';
import { CalendarCheck, MessageSquare, Wrench } from 'lucide-react';
import ImagePlaceholder from '../Components/ImagePlaceholder';
import { PublicLayout } from '../Components/Layout';
import Thumb from '../Components/Thumb';
import { results, Service } from '../data';

const steps = [
    { title: 'Choose a service', text: 'Pick what your vehicle needs from our six services.' },
    { title: 'Send your request', text: 'Fill in the short booking form with your vehicle and schedule.' },
    { title: 'We confirm with you', text: 'MZ Autoworks confirms your schedule. You get a notification.' },
];

export default function Home({ services }: { services: Service[] }) {
    const preferred = ['ppf', 'ceramic', 'correction'];
    const picked = services.filter((s) => preferred.includes(s.id));
    const featured = (picked.length ? picked : services).slice(0, 3);

    return (
        <PublicLayout>
            <Head title="Home" />

            <section className="hero">
                <div className="container">
                    <p className="eyebrow">Premium Automotive Care</p>
                    <h1>Protect Your Investment. Elevate Your Drive.</h1>
                    <p>
                        Professional automotive care, paint protection, and detailing services designed to keep your
                        vehicle looking its best.
                    </p>
                    <div className="hero-actions">
                        <Link href="/book" className="btn">Book an Appointment</Link>
                        <Link href="/services" className="btn btn-outline">Explore Our Services</Link>
                    </div>
                    <p className="note">Sample images shown for layout only. Payment is made in person at the shop.</p>
                </div>
            </section>

            <section className="section" style={{ padding: '28px 0' }}>
                <div className="container steps">
                    {steps.map((s, i) => (
                        <div className="card step" key={s.title}>
                            <span className="step-num">{i + 1}</span>
                            <div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section section-alt">
                <div className="container grid-2">
                    <div>
                        <p className="eyebrow">About Us</p>
                        <h2>Automotive care, done with attention to detail.</h2>
                        <p className="muted" style={{ marginTop: 12 }}>
                            MZ Autoworks is an automotive service business offering PPF, paint protection, and
                            detailing for your vehicle.
                        </p>
                        <p style={{ marginTop: 12 }}>
                            <Link href="/about" className="link">More about us</Link>
                        </p>
                    </div>
                    <ImagePlaceholder className="rounded" label="Sample image — Workshop" />
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Featured Services</p>
                        <h2>What we do</h2>
                    </div>
                    <div className="grid-3">
                        {featured.map((s) => (
                            <div className="card" key={s.id}>
                                <Thumb src={s.image} label={`Sample image — ${s.short}`} hint={s.name} />
                                <div className="card-body">
                                    <div className="title-row">
                                        <h3>{s.short}</h3>
                                        {s.featured && <span className="badge">★ Featured</span>}
                                    </div>
                                    <p>{s.desc}</p>
                                    <span className="price">{s.price}</span>
                                    <div>
                                        <Link href="/services" className="btn btn-outline btn-sm">View Details</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Our Work</p>
                        <h2>Before &amp; after</h2>
                    </div>
                    <div className="grid-3">
                        {results.map((r) => (
                            <div className="card" key={r.title}>
                                <ImagePlaceholder label={`Sample image — ${r.title}`} />
                                <div className="card-body">
                                    <h3>{r.title}</h3>
                                    <p>{r.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Why Choose Us</p>
                        <h2>Why customers may choose us</h2>
                    </div>
                    <div className="grid-3">
                        <div className="card why">
                            <Wrench size={20} />
                            <div>
                                <h3>Focused services</h3>
                                <p>PPF, undercoating, ceramic coating, PMS, paint correction and premium carwash.</p>
                            </div>
                        </div>
                        <div className="card why">
                            <CalendarCheck size={20} />
                            <div>
                                <h3>Easy booking</h3>
                                <p>Send an appointment request online in a few simple steps.</p>
                            </div>
                        </div>
                        <div className="card why">
                            <MessageSquare size={20} />
                            <div>
                                <h3>Direct communication</h3>
                                <p>Reach us through Facebook for questions and pricing.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <h2>Ready to book your service?</h2>
                    <p>Send an appointment request and we'll confirm it with you.</p>
                    <Link href="/book" className="btn">Book an Appointment</Link>
                </div>
            </section>
        </PublicLayout>
    );
}