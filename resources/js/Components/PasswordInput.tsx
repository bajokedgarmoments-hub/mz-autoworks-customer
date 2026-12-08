import { useState } from 'react';

export default function PasswordInput({
    value,
    onChange,
    placeholder,
}: {
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
}) {
    const [show, setShow] = useState(false);
    return (
        <div className="pw-wrap">
            <input
                className="input"
                type={show ? 'text' : 'password'}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
            <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>
                {show ? 'Hide' : 'Show'}
            </button>
        </div>
    );
}