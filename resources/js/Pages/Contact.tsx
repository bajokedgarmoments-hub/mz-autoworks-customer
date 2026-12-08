import { Head, Link } from '@inertiajs/react';
import { Clock, MapPin, MessageSquare, Phone } from 'lucide-react';
import ImagePlaceholder from '../Components/ImagePlaceholder';
import { PublicLayout } from '../Components/Layout';
import { useBusiness } from '../auth';

export default function Contact() {
    const business = useBusiness();
    const hasAddress = !!business.address && !business.address.startsWith('[');
    const query = encodeURIComponent(business.address);

    return (
        <PublicLayout>
            <Head title="Contact" />

            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Contact</p>
                        <h2>Get in touch</h2>
                        <p>Call or message us for pricing and questions.</p>
                    </div>

                    <div className="contact-grid">
                        <div className="card info-card">
                            <Phone size={22} />
                            <div>
                                <h3>Contact number</h3>
                                <p>{business.phone}</p>
                            </div>
                        </div>
                        <div className="card info-card">
                            <MessageSquare size={22} />
                            <div>
                                <h3>Facebook</h3>
                                <p>{business.facebook}</p>
                            </div>
                        </div>
                        <div className="card info-card">
                            <MapPin size={22} />
                            <div>
                                <h3>Address</h3>
                                <p>{business.address}</p>
                            </div>
                        </div>
                        <div className="card info-card">
                            <Clock size={22} />
                            <div>
                                <h3>Business hours</h3>
                                <p>{business.hours}</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-actions">
                        <a href={`tel:${business.phoneRaw}`} className="btn">Call Us</a>
                        <a href={business.facebookUrl} target="_blank" rel="noreferrer" className="btn btn-outline">Open Facebook</a>
                        {hasAddress && (
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline"
                            >
                                Open in Google Maps
                            </a>
                        )}
                        <Link href="/book" className="btn btn-outline">Book an Appointment</Link>
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    {hasAddress ? (
                        <iframe
                            title="Shop location"
                            className="map-frame"
                            loading="lazy"
                            src={`https://www.google.com/maps?q=${query}&output=embed`}
                        />
                    ) : (
                        <ImagePlaceholder className="rounded" label="Map placeholder" />
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}