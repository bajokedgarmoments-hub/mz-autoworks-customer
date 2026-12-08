import { Head, Link } from '@inertiajs/react';
import ImagePlaceholder from '../Components/ImagePlaceholder';
import { PublicLayout } from '../Components/Layout';
import { Service } from '../data';

export default function About({ services }: { services: Service[] }) {
    return (
        <PublicLayout>
            <Head title="About" />

            <section className="section">
                <div className="container grid-2">
                    <div>
                        <p className="eyebrow">About Us</p>
                        <h1>Protect. Enhance. Drive.</h1>
                        <p className="muted" style={{ marginTop: 14 }}>
                            MZ Autoworks is an automotive service business offering PPF, undercoating, ceramic
                            coating, PMS, paint correction and premium carwash.
                        </p>
                    </div>
                    <ImagePlaceholder className="rounded" label="Sample image — Workshop" />
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">What we offer</p>
                        <h2>Our services</h2>
                    </div>
                    <div className="grid-3">
                        {services.map((s) => (
                            <div className="card why" key={s.id}>
                                <div>
                                    <h3>{s.short}</h3>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <h2>Have questions?</h2>
                    <p>Reach out to us or send an appointment request.</p>
                    <div className="hero-actions">
                        <Link href="/contact" className="btn btn-outline">Contact Us</Link>
                        <Link href="/book" className="btn">Book an Appointment</Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}