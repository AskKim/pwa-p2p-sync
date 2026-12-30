/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the PWA Local P2P / LAN Sync Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pwa-p2p-sync`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pwa-p2p-sync',
  version: '0.1.0-alpha.1',
  moduleId: 'p2p-sync',
  kind: 'panel',
  title: 'PWA Local P2P / LAN Sync Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@engine/primitives/crypto',
    '@engine/primitives/genericSync',
    '@engine/storage/lanWebRtcTransport',
    '@utils/useAsyncSubmitLock',
  ]),
  sourceFileCount: 5,
  sourceFiles: Object.freeze([
    'src/app/ports/p2pLanChannel.ts',
    'src/components/hub/HubSyncPanel.tsx',
    'src/components/schedulerGantt/SchedulerGanttP2pDrawer.tsx',
    'src/domain/p2pSyncProtocol.ts',
    'src/storage/p2pLanChannel.ts',
  ]),
});
