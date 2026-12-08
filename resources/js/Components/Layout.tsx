import { Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Bell, CarFront, Home, Images, Info, Moon, Phone, Settings, Sun, Wrench } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { getNotify, getTheme, setTheme, useBusiness, useFlash, useUnread } from '../auth';
import { playSuccess, useLiveAlerts } from '../sound';

export function Logo({ size = 56, className = '' }: { size?: number; className?: string }) {
    return (
        <span className={`logo-box ${className}`} style={{ width: size, height: size }}>
            <img src="/images/logo.jpg" alt="MZ Autoworks" />
        </span>
    );
}

export function BackButton() {
    const goBack = () => (window.history.length > 1 ? window.history.back() : router.visit('/home'));
    return (
        <button className="icon-btn" aria-label="Back" onClick={goBack}>
            <ArrowLeft size={18} />
        </button>
    );
}

export function ThemeButton() {
    const [light, setLight] = useState(getTheme() === 'light');
    const toggle = () => {
        const next = !light;
        setLight(next);
        setTheme(next ? 'light' : 'dark');
    };
    return (
        <button className="icon-btn" aria-label="Toggle light mode" onClick={toggle}>
            {light ? <Moon size={18} /> : <Sun size={18} />}
        </button>
    );
}

export function Footer() {
    const business = useBusiness();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <Logo size={96} className="footer-logo" />
                        <p>Protect. Enhance. Drive.</p>
                    </div>
                    <div>
                        <h4>Links</h4>
                        <ul>
                            <li><Link href="/home">Home</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/gallery">Gallery</Link></li>
                            <li><Link href="/about">About</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/book">Book</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Contact</h4>
                        <ul>
                            <li>{business.phone}</li>
                            <li>{business.address}</li>
                            <li>{business.hours}</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Social</h4>
                        <ul>
                            <li>Facebook: {business.facebook}</li>
                        </ul>
                    </div>
                </div>
                <p className="copyright">© 2026 MZ Autoworks</p>
            </div>
        </footer>
    );
}

const links = [
    { href: '/home', label: 'Home', icon: Home },
    { href: '/services', label: 'Services', icon: Wrench },
    { href: '/gallery', label: 'Gallery', icon: Images },
    { href: '/about', label: 'About', icon: Info },
    { href: '/contact', label: 'Contact', icon: Phone },
];

export function PublicLayout({
    children,
    back = true,
    showFlash = true,
}: {
    children: ReactNode;
    back?: boolean;
    showFlash?: boolean;
}) {
    const { url, props } = usePage();
    const path = url.split('?')[0];
    const flash = useFlash();
    const unread = useUnread();
    const fresh = useLiveAlerts(unread, 'unreadNotices');
    const showBadge = unread > 0 && getNotify();
    const flashObject = (props as any).flash;

    // Success sound whenever the server sends a success message.
    useEffect(() => {
        if (flash) playSuccess();
    }, [flashObject]);

    const showBack = back && path !== '/home';

    return (
        <div className="page has-nav">
            <header className="topbar">
                <div className="topbar-in">
                    <div className="top-left">
                        {showBack && <BackButton />}
                        <Link href="/home" className="brand">
                            <Logo size={56} />
                        </Link>
                    </div>
                    <nav className="nav">
                        {links.map((l) => {
                            const active = path === l.href || path.startsWith(l.href + '/');
                            const Icon = l.icon;
                            return (
                                <Link key={l.href} href={l.href} className={`nav-link ${active ? 'active' : ''}`}>
                                    <Icon size={18} /> {l.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <div className="topbar-right">
                        <Link href="/book" className="btn btn-sm">Book</Link>
                        <Link href="/notifications" className={`icon-btn bell ${showBadge ? 'ring' : ''}`} aria-label="Notifications">
                            <Bell size={18} />
                            {showBadge && <span className="bell-badge">{unread > 9 ? '9+' : unread}</span>}
                        </Link>
                        <ThemeButton />
                        <Link href="/account" className="icon-btn" aria-label="Settings">
                            <Settings size={18} />
                        </Link>
                    </div>
                </div>
            </header>
            {fresh && (
                <Link href="/notifications" className="toast" role="status">
                    New notification. Tap to read it.
                </Link>
            )}
            <main className="main">
                {showFlash && flash && (
                    <div className="container flash-wrap">
                        <div className="alert alert-ok">{flash}</div>
                    </div>
                )}
                {children}
            </main>
            <Footer />
        </div>
    );
}

export function AuthLayout({
    eyebrow,
    title,
    subtitle,
    showBack = false,
    children,
}: {
    eyebrow: string;
    title: string;
    subtitle: string;
    showBack?: boolean;
    children: ReactNode;
}) {
    return (
        <div className="page">
            <header className="topbar">
                <div className="auth-top">
                    <div className="top-left">
                        {showBack && <BackButton />}
                        <Link href="/" className="brand">
                            <Logo size={56} />
                        </Link>
                    </div>
                    <ThemeButton />
                </div>
            </header>
            <main className="auth">
                <section className="auth-hero">
                    <div className="auth-hero-bg" />
                    <CarFront className="auth-car" strokeWidth={1} />
                    <div className="auth-hero-text">
                        <p className="eyebrow">{eyebrow}</p>
                        <h1>{title}</h1>
                        <p className="muted">{subtitle}</p>
                        <small>Sample image — luxury car, detailing studio</small>
                    </div>
                </section>
                <section className="auth-form">
                    <div className="auth-box">{children}</div>
                </section>
            </main>
            <Footer />
        </div>
    );
}