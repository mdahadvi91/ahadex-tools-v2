import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

const ADSENSE_ID_PATTERN = /^ca-pub-\d{16}$/;
const GA_ID_PATTERN = /^G-[A-Z0-9]{6,}$/;

function isValidHttpsUrl(value: string): boolean {
  if (!value.startsWith('https://')) return false;
  if (value.endsWith('/')) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.pathname !== '/' && parsed.pathname !== '') return false;
    if (parsed.search !== '' || parsed.hash !== '') return false;
    return true;
  } catch {
    return false;
  }
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  if (mode === 'production' && env.VITE_SITE_URL && env.VITE_SITE_URL.trim() !== '') {
    if (!isValidHttpsUrl(env.VITE_SITE_URL.trim())) {
      throw new Error(
        `VITE_SITE_URL must be an https URL without trailing slash. ` +
          `Received: "${env.VITE_SITE_URL}".`,
      );
    }
  }

  if (env.VITE_GA_MEASUREMENT_ID && !GA_ID_PATTERN.test(env.VITE_GA_MEASUREMENT_ID)) {
    throw new Error(`VITE_GA_MEASUREMENT_ID is malformed: "${env.VITE_GA_MEASUREMENT_ID}".`);
  }

  if (env.VITE_ADSENSE_PUBLISHER_ID && !ADSENSE_ID_PATTERN.test(env.VITE_ADSENSE_PUBLISHER_ID)) {
    throw new Error(`VITE_ADSENSE_PUBLISHER_ID is malformed: "${env.VITE_ADSENSE_PUBLISHER_ID}".`);
  }

  const configuredAllowedHosts = (env.VITE_ALLOWED_HOSTS ?? '')
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean);

  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['onnxruntime-web'],
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      ...(configuredAllowedHosts.length > 0 ? { allowedHosts: configuredAllowedHosts } : {}),
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      outDir: isSsrBuild ? '.build/server' : 'dist',
      emptyOutDir: true,
      sourcemap: false,
      rollupOptions: isSsrBuild
        ? undefined
        : {
            output: {
              manualChunks(id) {
                if (
                  id.includes('node_modules/react/') ||
                  id.includes('node_modules/react-dom/') ||
                  id.includes('node_modules/react-router')
                ) {
                  return 'vendor-react';
                }
                if (id.includes('node_modules/pdf-lib') || id.includes('node_modules/@pdf-lib')) {
                  return 'vendor-pdf';
                }
                if (id.includes('node_modules/pdfjs-dist')) {
                  return 'vendor-pdfjs';
                }
                if (id.includes('node_modules/lucide-react')) {
                  return 'vendor-icons';
                }
                return undefined;
              },
            },
          },
    },
  };
});
