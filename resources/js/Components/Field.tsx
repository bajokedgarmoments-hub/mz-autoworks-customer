import { ReactNode } from 'react';

export default function Field({
    label,
    required,
    error,
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    children: ReactNode;
}) {
    return (
        <label className="field">
            <span className="field-label">
                {label}
                {required && <span className="req"> *</span>}
            </span>
            {children}
            {error && <span className="field-error">{error}</span>}
        </label>
    );
}