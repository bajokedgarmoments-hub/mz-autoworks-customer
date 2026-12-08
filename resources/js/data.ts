export type Business = {
    phone: string;
    phoneRaw: string;
    address: string;
    hours: string;
    facebook: string;
    facebookUrl: string;
};

export type Service = {
    id: string;
    name: string;
    short: string;
    desc: string;
    price: string;
    featured?: boolean;
    image: string | null;
};

export type GalleryItem = {
    id: number;
    title: string;
    category: string;
    image: string | null;
};

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export type BookingItem = {
    id: number;
    service: string;
    vehicle: string;
    vehicleType: string;
    date: string;
    time: string;
    status: BookingStatus;
    notes: string;
    paid: boolean;
};

export type NoticeItem = {
    id: number;
    title: string;
    message: string;
    read: boolean;
    when: string;
};

export type AccountStats = { total: number; active: number; completed: number };

export const galleryCategories = ['PPF', 'Undercoating', 'Ceramic Coating', 'PMS', 'Paint Correction', 'Premium Carwash'];

export const results = [
    { title: 'Paint Correction', desc: 'Smooth, glossy paint with visible clarity.' },
    { title: 'Ceramic Coating', desc: 'Glossy finish with easier cleaning.' },
    { title: 'Premium Carwash', desc: 'A clean finish inside and out.' },
];

export const vehicleTypes = ['Sedan', 'SUV', 'Pickup', 'Van', 'Hatchback', 'Motorcycle', 'Other'];

/** Built-in sample photos (stored in public/images). Used when the admin has not uploaded a photo. */
const DEFAULT_IMAGES: [RegExp, string][] = [
    [/ppf|paint protection/i, '/images/ppf.jpg'],
    [/undercoat/i, '/images/undercoating.jpg'],
    [/ceramic/i, '/images/ceramic-coating.jpg'],
    [/pms|maintenance/i, '/images/pms.jpg'],
    [/correction|polish/i, '/images/paint-correction.jpg'],
    [/carwash|car wash|wash/i, '/images/premium-carwash.jpg'],
];

export function defaultImageFor(text?: string | null): string | null {
    if (!text) return null;
    for (const [pattern, src] of DEFAULT_IMAGES) {
        if (pattern.test(text)) return src;
    }
    return null;
}

/** Booking times: every 30 minutes from 8:00 AM to 6:00 PM. */
export const timeSlots: { value: string; label: string; minutes: number }[] = (() => {
    const out: { value: string; label: string; minutes: number }[] = [];
    const pad = (n: number) => String(n).padStart(2, '0');
    for (let m = 8 * 60; m <= 18 * 60; m += 30) {
        const h = Math.floor(m / 60);
        const mm = m % 60;
        const h12 = h % 12 === 0 ? 12 : h % 12;
        out.push({ value: `${pad(h)}:${pad(mm)}`, label: `${h12}:${pad(mm)} ${h < 12 ? 'AM' : 'PM'}`, minutes: m });
    }
    return out;
})();