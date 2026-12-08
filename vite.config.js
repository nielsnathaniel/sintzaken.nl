import { resolve } from 'path';
import { readdirSync } from 'fs';
import { defineConfig } from 'vite';

// Alle .html-bestanden in de hoofdmap worden automatisch meegebouwd
// (inclusief contact.html en de gegenereerde sint-huren-*.html pagina's).
const input = {};
for (const file of readdirSync(__dirname)) {
    if (file.endsWith('.html')) {
        input[file.replace(/\.html$/, '')] = resolve(__dirname, file);
    }
}

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            input
        }
    }
});
