<?php

namespace App\Support;

class Clean
{
    /**
     * Turn any Philippine mobile format into 09XXXXXXXXX.
     * Accepts: 0991 046 6415, 09910466415, +63 991 046 6415, 639910466415, 9910466415
     */
    public static function phone(?string $value): string
    {
        $digits = preg_replace('/\D+/', '', (string) $value);

        if (strlen($digits) === 12 && str_starts_with($digits, '63')) {
            return '0'.substr($digits, 2);
        }

        if (strlen($digits) === 10 && str_starts_with($digits, '9')) {
            return '0'.$digits;
        }

        return $digits;
    }

    /** Empty email becomes null; otherwise trimmed and lowercase. */
    public static function email(?string $value): ?string
    {
        $value = trim((string) $value);

        return $value === '' ? null : mb_strtolower($value);
    }
}