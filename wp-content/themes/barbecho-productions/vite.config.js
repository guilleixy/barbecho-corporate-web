import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { defineConfig } from 'vite';

const themeRoot = import.meta.dirname;
const blocksDirectory = resolve(themeRoot, 'blocks');
const buildDirectory = resolve(themeRoot, '.vite-build');

function findFiles(directory, extension) {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const path = resolve(directory, entry.name);

        if (entry.isDirectory()) {
            return findFiles(path, extension);
        }

        return entry.isFile() && extname(entry.name) === extension ? [path] : [];
    });
}

function addBlockEntries(entries, extension, outputDirectory) {
    for (const path of findFiles(blocksDirectory, extension)) {
        if (path.endsWith('.min.js')) {
            continue;
        }

        const name = basename(path, extension);
        const outputName = `${outputDirectory}/${name}`;

        if (entries[outputName]) {
            throw new Error(`Multiple block assets would compile to ${outputName}`);
        }

        entries[outputName] = path;
    }
}

// WordPress identifica el tema por la cabecera de style.css, que el minificador elimina
function restoreThemeHeader(stylesheet) {
    const source = readFileSync(resolve(themeRoot, 'assets/styles/style.scss'), 'utf8');
    const header = source.match(/\/\*!([\s\S]*?)\*\//);

    if (!header || !header[1].includes('Theme Name:')) {
        throw new Error('No se encontró la cabecera del tema en assets/styles/style.scss');
    }

    const css = readFileSync(stylesheet, 'utf8');

    if (!css.includes('Theme Name:')) {
        writeFileSync(stylesheet, `/*!${header[1]}*/
${css}`);
    }
}

function publishThemeAssets() {
    return {
        name: 'publish-theme-assets',
        writeBundle(options, bundle) {
            for (const output of Object.values(bundle)) {
                const source = resolve(options.dir, output.fileName);
                const destination = resolve(themeRoot, output.fileName);

                mkdirSync(dirname(destination), { recursive: true });
                copyFileSync(source, destination);

                if (output.fileName === 'style.css') {
                    restoreThemeHeader(destination);
                }
            }
        },
        closeBundle() {
            rmSync(buildDirectory, { force: true, recursive: true });
        },
    };
}

export default defineConfig(({ mode }) => {
    const entries = {
        style: resolve(themeRoot, 'assets/styles/style.scss'),
        'css/editor-styles': resolve(themeRoot, 'assets/styles/admin/_editor.scss'),
        'js/scripts.min': resolve(themeRoot, 'assets/scripts/scripts.js'),
    };

    addBlockEntries(entries, '.js', 'js/blocks');
    addBlockEntries(entries, '.scss', 'css/blocks');

  return {
    base: './',
      plugins: [publishThemeAssets()],
      build: {
          cssCodeSplit: true,
          cssTarget: 'chrome61',
          minify: mode === 'development' ? false : 'oxc',
          outDir: buildDirectory,
          rollupOptions: {
              input: entries,
            output: {
              assetFileNames: (assetInfo) => {
                const name = assetInfo.names?.[0] ?? '';

                if (/\.(woff2?|ttf|otf|eot)$/.test(name)) {
                  const fontFamily = ['CabinetGrotesk', 'FjallaOne', 'Oswald']
                      .find((family) => name.startsWith(`${family}-`));

                  if (fontFamily) {
                      return `fonts/${fontFamily}/[name][extname]`;
                  }

                  return 'fonts/[name][extname]';
                }
                return '[name][extname]'
              },
                  //assetFileNames: '[name][extname]',
              entryFileNames: '[name].js',
              },
          },
          sourcemap: mode === 'development',
      },
      css: {
          preprocessorOptions: {
              scss: {
                  loadPaths: [themeRoot],
              },
          },
      },
  };
});
