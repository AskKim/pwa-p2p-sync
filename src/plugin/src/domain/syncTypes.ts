/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Shared, app-agnostic types and helpers for P2P sync operations and conflicts.
 * PART 2 — FOR AI / DEVELOPERS: Domain-agnostic sync types aligned with `@askkim/offline-pwa-engine`.
 */

import type { GenericSyncOperation } from '@askkim/offline-pwa-engine/engine/primitives/genericSync';

export type SyncOperation = GenericSyncOperation<string>;

/** Audit row recording two devices writing the same field. */
export interface SyncConflictEntry {
  conflict_id: string;
  entity_type: string;
  entity_uuid: string;
  entity_label: string;
  field_name: string;
  winning_value: unknown;
  winning_device_id: string;
  winning_timestamp: string;
  losing_value: unknown;
  losing_device_id: string;
  losing_timestamp: string;
  detected_at: string;
  resolved: boolean;
  resolved_at?: string;
}

/** Structural sync status reported by local directory / peer channels. */
export interface BackupSyncStatus {
  state: 'idle' | 'syncing' | 'synced' | 'error';
  detail?: string;
  lastSyncedAt?: string | null;
}

/** Returns current UTC timestamp in ISO-8601 format. */
export function nowIsoUtc(): string {
  return new Date().toISOString();
}

/** Minimal domain-agnostic structural check for an incoming sync operation. */
export function isValidSyncOperation(op: unknown): op is SyncOperation {
  if (!op || typeof op !== 'object') return false;
  const r = op as Record<string, unknown>;
  return (
    typeof r.op_id === 'string' &&
    r.op_id.length > 0 &&
    typeof r.entity_type === 'string' &&
    r.entity_type.length > 0 &&
    typeof r.entity_uuid === 'string' &&
    r.entity_uuid.length > 0 &&
    typeof r.device_id === 'string' &&
    r.device_id.length > 0 &&
    typeof r.timestamp === 'string' &&
    r.timestamp.length > 0 &&
    typeof r.logical_counter === 'number' &&
    Number.isFinite(r.logical_counter) &&
    typeof r.field_name === 'string' &&
    r.field_name.length > 0
  );
}
