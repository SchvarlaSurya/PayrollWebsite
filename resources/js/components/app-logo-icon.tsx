import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" fill="#4F46E5" />
            <text x="20" y="26" textAnchor="middle" fontSize="20" fontWeight="bold" fill="white">₿</text>
        </svg>
    );
}