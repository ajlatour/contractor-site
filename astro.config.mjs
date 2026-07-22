import { defineConfig, logHandlers, memoryCache } from 'astro/config';

export default defineConfig({
    cache: {
        provider: memoryCache(),
    },
    routeRules: {
        '/blog/[...path]': { maxAge: 300, swr: 60 },
    },
})