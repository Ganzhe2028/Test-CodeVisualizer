import { describe, expect, it } from 'vitest';
import {
  MAX_Z_DEPTH,
  MIN_Z_DEPTH,
  clampDepth,
  depthToSnapshotIndex,
  getSnapshotAtDepth
} from './depthMapping';

describe('clampDepth', () => {
  it('clamps values to configured range', () => {
    expect(clampDepth(-50)).toBe(MIN_Z_DEPTH);
    expect(clampDepth(3120)).toBe(MAX_Z_DEPTH);
    expect(clampDepth(1280)).toBe(1280);
  });
});

describe('depthToSnapshotIndex', () => {
  it('returns 0 before snapshot threshold', () => {
    expect(depthToSnapshotIndex(0)).toBe(0);
    expect(depthToSnapshotIndex(1999)).toBe(0);
  });

  it('increments one index every 100 depth units after 2000', () => {
    expect(depthToSnapshotIndex(2000)).toBe(0);
    expect(depthToSnapshotIndex(2099.9)).toBe(0);
    expect(depthToSnapshotIndex(2100)).toBe(1);
    expect(depthToSnapshotIndex(2299)).toBe(2);
  });
});

describe('getSnapshotAtDepth', () => {
  const snapshots = [{ step: 0 }, { step: 1 }, { step: 2 }];

  it('returns null for empty data', () => {
    expect(getSnapshotAtDepth(2100, [])).toBeNull();
    expect(getSnapshotAtDepth(2100, null)).toBeNull();
  });

  it('returns bounded snapshot using depth-derived index', () => {
    expect(getSnapshotAtDepth(2000, snapshots)).toEqual({ step: 0 });
    expect(getSnapshotAtDepth(2100, snapshots)).toEqual({ step: 1 });
    expect(getSnapshotAtDepth(9999, snapshots)).toEqual({ step: 2 });
  });
});
