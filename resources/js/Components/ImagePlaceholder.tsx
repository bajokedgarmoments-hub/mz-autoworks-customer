import { CarFront } from 'lucide-react';
import { useState } from 'react';
import { defaultImageFor } from '../data';

export default function ImagePlaceholder({
    label,
    src,
    hint,
    className = '',
}: {
    label?: string;
    src?: string | null;
    hint?: string;
    className?: string;
}) {
    const [failed, setFailed] = useState<string | null>(null);

    // Order: photo uploaded by the admin, then the built-in photo for that service, then a car icon.
    const photo = src ?? defaultImageFor(hint);
    const showPhoto = !!photo && failed !== photo;

    return (
        <div className={`img-ph ${className}`}>
            {showPhoto ? (
                <img src={photo as string} alt={label ?? ''} className="ph-photo" decoding="async" onError={() => setFailed(photo)} />
            ) : (
                <>
                    <CarFront className="ph-icon" strokeWidth={1.2} />
                    {label && <span className="img-label">{label}</span>}
                </>
            )}
        </div>
    );
}