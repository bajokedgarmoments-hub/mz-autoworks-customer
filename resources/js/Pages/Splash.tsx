import { Head, router } from '@inertiajs/react';
import { useEffect } from 'react';
import { useAuthUser } from '../auth';
import { Logo } from '../Components/Layout';

export default function Splash() {
    const user = useAuthUser();

    useEffect(() => {
        const t = setTimeout(() => {
            router.visit(user ? '/home' : '/login', { replace: true });
        }, 1400);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="splash">
            <Head title="Welcome" />
            <Logo size={130} />
            <div className="spinner" />
            <p>Protect. Enhance. Drive.</p>
        </div>
    );
}