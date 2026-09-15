'use strict';

const fs = require('fs');
const { Compilation, sources } = require('webpack');

const PLUGIN_NAME = 'ManifestVersionPlugin';

/**
 * Emits `manifest.json` from the public folder with its `version` field set
 * from package.json, so the app version has a single source of truth.
 * Works for both the dev server (served from memory) and production builds
 * (overwrites the copy made from the public folder).
 */
class ManifestVersionPlugin {
  constructor({ manifestPath, version }) {
    this.manifestPath = manifestPath;
    this.version = version;
  }

  apply(compiler) {
    compiler.hooks.thisCompilation.tap(PLUGIN_NAME, compilation => {
      // Rebuild the asset in watch mode when the source manifest changes.
      compilation.fileDependencies.add(this.manifestPath);

      compilation.hooks.processAssets.tap(
        { name: PLUGIN_NAME, stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
        () => {
          const manifest = JSON.parse(fs.readFileSync(this.manifestPath, 'utf8'));
          manifest.version = this.version;
          const content = JSON.stringify(manifest, null, 2) + '\n';
          compilation.emitAsset('manifest.json', new sources.RawSource(content));
        }
      );
    });
  }
}

module.exports = ManifestVersionPlugin;
