import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: '/pgkhiszpania/', // Use subdirectory for subdomain
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      css: {
        devSourcemap: true,
        postcss: {}
      },
      esbuild: {
        logOverride: {
          // Suppress all overflow and deprecation warnings
          'deprecated-overflow': 'silent',
          'relationships': 'silent',
          'unsupported-css-nesting': 'silent'
        },
        // Suppress warnings in general
        logLevel: 'error'
      },
      // Suppress Vite warnings
      logLevel: 'warn'
    };
});
