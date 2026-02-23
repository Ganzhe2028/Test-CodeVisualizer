export const MIN_Z_DEPTH = 0;
export const MAX_Z_DEPTH = 3000;
export const SNAPSHOT_START_DEPTH = 2000;
export const SNAPSHOT_STEP_SIZE = 100;

export function clampDepth(value, min = MIN_Z_DEPTH, max = MAX_Z_DEPTH) {
  return Math.min(max, Math.max(min, value));
}

export function depthToSnapshotIndex(
  zDepth,
  startDepth = SNAPSHOT_START_DEPTH,
  stepSize = SNAPSHOT_STEP_SIZE
) {
  if (zDepth < startDepth) {
    return 0;
  }

  return Math.max(0, Math.floor((zDepth - startDepth) / stepSize));
}

export function getSnapshotAtDepth(zDepth, snapshots) {
  if (!Array.isArray(snapshots) || snapshots.length === 0) {
    return null;
  }

  const index = depthToSnapshotIndex(zDepth);
  const boundedIndex = Math.min(index, snapshots.length - 1);
  return snapshots[boundedIndex];
}
