import ImagePlaceholder from './ImagePlaceholder';

export default function Thumb({
    src,
    label,
    hint,
    className = '',
}: {
    src?: string | null;
    label?: string;
    hint?: string;
    className?: string;
}) {
    return <ImagePlaceholder src={src} label={label} hint={hint ?? label} className={className} />;
}