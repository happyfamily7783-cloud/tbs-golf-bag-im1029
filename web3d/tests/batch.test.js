import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { createBatch } from '../src/world/batch.js';

const matA = new THREE.MeshStandardMaterial();
const matB = new THREE.MeshStandardMaterial();
const glass = new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.2 });

const bounds = (mesh) => { mesh.geometry.computeBoundingBox(); return mesh.geometry.boundingBox; };

describe('static batch', () => {
  it('merges parts into one mesh per material', () => {
    const b = createBatch();
    for (let i = 0; i < 20; i += 1) b.box(1, 1, 1, matA, i, 0, 0);
    b.cyl(0.5, 2, matB, 0, 0, 0);
    b.sphere(0.3, matB, 0, 3, 0);
    expect(b.count()).toBe(22);
    const g = b.build();
    expect(g.children).toHaveLength(2);
  });

  it('boxes sit on their base and nested frames compose (offset, then turn)', () => {
    const b = createBatch();
    b.at({ x: 10, z: 5 }, () => b.box(2, 3, 2, matA, 1, 0, 0));
    const bb = bounds(b.build().children[0]);
    expect(bb.min.x).toBeCloseTo(10);
    expect(bb.max.x).toBeCloseTo(12);
    expect(bb.min.y).toBeCloseTo(0);
    expect(bb.max.y).toBeCloseTo(3);

    const r = createBatch();
    r.at({ x: 10, ry: Math.PI / 2 }, () => r.box(1, 1, 1, matA, 2, 0, 0));
    const rb = bounds(r.build().children[0]);
    // local +x turns to world -z under a +90° yaw
    expect((rb.min.z + rb.max.z) / 2).toBeCloseTo(-2);
    expect((rb.min.x + rb.max.x) / 2).toBeCloseTo(10);
  });

  it('transparent materials never cast shadows', () => {
    const b = createBatch();
    b.box(1, 1, 1, matA).box(1, 1, 1, glass);
    const g = b.build();
    const byMat = new Map(g.children.map((c) => [c.material, c]));
    expect(byMat.get(matA).castShadow).toBe(true);
    expect(byMat.get(glass).castShadow).toBe(false);
  });
});
