import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function readCompiledAppVersion(rootDir) {
  try {
    const constantsPath = path.resolve(rootDir, 'src/lib/constants.js');
    const txt = fs.readFileSync(constantsPath, 'utf8');
    const match = txt.match(/export\s+const\s+APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
    return match ? match[1].trim() : '';
  } catch {
    return '';
  }
}

function syncAppVersionPlugin() {
  const buildId = String(Date.now());
  return {
    name: 'sync-app-version-at-build',
    config() {
      return {
        define: {
          __NT_BUILD_ID__: JSON.stringify(buildId)
        }
      };
    },
    closeBundle() {
      try {
        const rootDir = process.cwd();
        const compiledVersion = readCompiledAppVersion(rootDir);
        if (!compiledVersion) return;

        const distDir = path.resolve(rootDir, 'dist');

        // 1. Luôn đồng bộ dist/version.json khớp 100% với APP_VERSION trong JS vừa build
        const distVersionPath = path.resolve(distDir, 'version.json');
        let versionPayload = { version: compiledVersion, releasedAt: new Date().toISOString() };
        if (fs.existsSync(distVersionPath)) {
          try {
            versionPayload = JSON.parse(fs.readFileSync(distVersionPath, 'utf8'));
          } catch {
            // Giữ payload mặc định
          }
        }
        versionPayload.version = compiledVersion;
        versionPayload.buildId = buildId;
        fs.writeFileSync(distVersionPath, JSON.stringify(versionPayload, null, 2) + '\n', 'utf8');

        // 2. Đồng bộ dist/sw.js khớp 100% với APP_VERSION vừa build
        const distSwPath = path.resolve(distDir, 'sw.js');
        if (fs.existsSync(distSwPath)) {
          const swText = fs.readFileSync(distSwPath, 'utf8');
          const nextSw = swText.replace(
            /const\s+APP_SW_VERSION\s*=\s*['"][^'"]+['"]/,
            `const APP_SW_VERSION = '${compiledVersion}'`
          );
          fs.writeFileSync(distSwPath, nextSw, 'utf8');
        }
      } catch (err) {
        console.warn('[sync-app-version-at-build]', err?.message || err);
      }
    }
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), syncAppVersionPlugin()],
  server: {
    port: 3000,
    host: true
  },
  build: {
    outDir: 'dist',
    target: 'es2020',
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'icons-vendor': ['lucide-react'],
          'firebase-vendor': ['firebase/app', 'firebase/firestore', 'firebase/analytics']
        }
      }
    }
  }
});
