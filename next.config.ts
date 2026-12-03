import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
    // output: 'standalone',
    images:{
        remotePatterns: [new URL('https://mowijat.wordpress.com/**'), new URL('https://slategrey-wolverine-872895.hostingersite.com/**')],
    },
    experimental: {
        typedRoutes: true,
    },
}; 
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);