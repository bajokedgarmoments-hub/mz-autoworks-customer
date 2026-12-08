/** Turn any Philippine mobile format into 09XXXXXXXXX (same rule as the server). */
export function cleanPhone(value: string): string {
    const d = value.replace(/\D+/g, '');
    if (d.length === 12 && d.startsWith('63')) return '0' + d.slice(2);
    if (d.length === 10 && d.startsWith('9')) return '0' + d;
    return d;
}

export const isPhMobile = (value: string) => /^09\d{9}$/.test(cleanPhone(value));

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value.trim());

const pad = (n: number) => String(n).padStart(2, '0');

/** Today's date in the browser's local time, as YYYY-MM-DD. */
export function todayLocal(): string {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Current local time as HH:MM. */
export function nowLocalTime(): string {
    const d = new Date();
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}