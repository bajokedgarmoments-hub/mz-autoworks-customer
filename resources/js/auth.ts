import { usePage } from '@inertiajs/react';
import { Business } from './data';

export type AuthUser = { id: number; name: string; contact: string; email: string };

const THEME_KEY = 'mz_theme';
const NOTIFY_KEY = 'mz_notify';

const defaultBusiness: Business = {
    phone: '0991 046 6415',
    phoneRaw: '09910466415',
    address: '[Address — to be confirmed]',
    hours: '[Business hours — to be confirmed]',
    facebook: 'MZ Autoworks',
    facebookUrl: 'https://www.facebook.com/',
};

/** The logged-in customer (comes from Laravel on every page). */
export function useAuthUser(): AuthUser | null {
    const { props } = usePage();
    return ((props as any).auth?.user ?? null) as AuthUser | null;
}

/** One-time success message from Laravel. */
export function useFlash(): string | null {
    const { props } = usePage();
    return ((props as any).flash?.success ?? null) as string | null;
}

/** Demo reset link (only sent while APP_DEBUG=true). */
export function useResetLink(): string | null {
    const { props } = usePage();
    return ((props as any).flash?.resetLink ?? null) as string | null;
}

/** Business info saved by the admin (phone, address, hours, Facebook). */
export function useBusiness(): Business {
    const { props } = usePage();
    return { ...defaultBusiness, ...((props as any).business ?? {}) } as Business;
}

/** Number of unread notifications (shown on the bell). */
export function useUnread(): number {
    const { props } = usePage();
    return Number((props as any).unreadNotices ?? 0);
}

export function getTheme(): 'dark' | 'light' {
    try {
        return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
        return 'dark';
    }
}

export function setTheme(theme: 'dark' | 'light') {
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch {}
    document.documentElement.setAttribute('data-theme', theme);
}

export function getNotify(): boolean {
    try {
        return localStorage.getItem(NOTIFY_KEY) !== 'false';
    } catch {
        return true;
    }
}

export function setNotify(value: boolean) {
    try {
        localStorage.setItem(NOTIFY_KEY, String(value));
    } catch {}
}