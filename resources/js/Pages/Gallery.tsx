import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import ImagePlaceholder from '../Components/ImagePlaceholder';
import { PublicLayout } from '../Components/Layout';
import Thumb from '../Components/Thumb';
import { GalleryItem, galleryCategories } from '../data';

export default function Gallery({ gallery }: { gallery: GalleryItem[] }) {
    const [filter, setFilter] = useState('All');
    const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);

    return (
        <PublicLayout>
            <Head title="Gallery" />

            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Gallery</p>
                        <h2>Our Work</h2>
                        <p>Photos of our work. Sample images are shown until real photos are uploaded.</p>
                    </div>

                    <div className="chips">
                        {['All', ...galleryCategories].map((c) => (
                            <button
                                key={c}
                                className={`chip ${filter === c ? 'active' : ''}`}
                                onClick={() => setFilter(c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>

                    {items.length === 0 && <div className="card empty-box"><p>No photos in this category yet.</p></div>}

                    <div className="grid-4">
                        {items.map((g) => (
                            <div className="card" key={g.id}>
                                <Thumb src={g.image} label={`Sample image — ${g.category}`} hint={g.category} />
                                <div className="card-body">
                                    <h3>{g.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="section-head" style={{ marginTop: 40 }}>
                        <h2>Before &amp; After</h2>
                    </div>
                    <div className="grid-2">
                        <ImagePlaceholder className="rounded" label="Sample image — Before (sample)" />
                        <ImagePlaceholder className="rounded" label="Sample image — After (sample)" />
                    </div>

                    <div className="card cta-card">
                        <h2>Want results like these?</h2>
                        <p>Send an appointment request and we will confirm your schedule.</p>
                        <Link href="/book" className="btn">Book an Appointment</Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}