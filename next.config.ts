import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '*.supabase.co',  // add this supabase
            },
        ],
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Powered-By', value: '' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    {
                        key: 'Content-Security-Policy',
                        value: [
                            'default-src \'self\'',
                            'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\'',
                            'style-src \'self\' \'unsafe-inline\'',
                            'img-src \'self\' data: blob: https://*.supabase.co',  // add supabase here
                            'font-src \'self\'',
                            'connect-src \'self\' https://ethioblackmarket.com ' + (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'),
                            'frame-ancestors \'none\'',
                        ].join('; '),
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
