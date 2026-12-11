'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { Maquette } from '@/lib/data';

// Direction of the Blender camera (azimuth -74°, elevation 34°), converted to Y-up.
const DIR = new THREE.Vector3(0.2285, 0.559, 0.797).normalize();

function groupOf(o: THREE.Object3D | null): string | null {
  while (o) { if (o.name.startsWith('grp_')) return o.name.slice(4); o = o.parent; }
  return null;
}

function Scene({ src, m, selected, onSelect }: { src: string; m: Maquette; selected: string; onSelect: (id: string) => void }) {
  const { scene } = useGLTF(src);
  const [hover, setHover] = useState<string | null>(null);
  const root = useMemo(() => {
    const s = scene.clone(true);
    s.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) mesh.material = Array.isArray(mesh.material) ? mesh.material.map((x) => x.clone()) : mesh.material.clone();
    });
    return s;
  }, [scene]);
  useEffect(() => {
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const id = groupOf(mesh);
      const on = id && (id === hover || id === selected);
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((mat) => {
        const std = mat as THREE.MeshStandardMaterial;
        if (std.emissive) std.emissive.set(on && id && m.els[id] ? m.els[id].color : '#000000');
        if (std.emissive) std.emissiveIntensity = on ? (id === hover ? 0.45 : 0.25) : 0;
      });
    });
  }, [root, hover, selected, m]);
  return (
    <primitive object={root}
      onPointerMove={(e: { object: THREE.Object3D; stopPropagation: () => void }) => { e.stopPropagation(); const id = groupOf(e.object); setHover(id && m.els[id] ? id : null); }}
      onPointerOut={() => setHover(null)}
      onClick={(e: { object: THREE.Object3D; stopPropagation: () => void }) => { e.stopPropagation(); const id = groupOf(e.object); if (id && m.els[id]) onSelect(id); }} />
  );
}

export default function Model3D(props: { src: string; m: Maquette; selected: string; onSelect: (id: string) => void }) {
  const target = new THREE.Vector3(0, 0.9, 0);
  const pos = DIR.clone().multiplyScalar(20).add(target);
  return (
    <Canvas camera={{ position: [pos.x, pos.y, pos.z], fov: 30, near: 0.1, far: 200 }} dpr={[1, 2]} aria-label="Maquette 3D : faites-la tourner, cliquez une pièce pour lire sa fiche">
      <color attach="background" args={['#ECE9E3']} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[6, 10, 4]} intensity={2.2} />
      <Suspense fallback={null}><Scene {...props} /></Suspense>
      <OrbitControls target={target} enablePan={false} minDistance={8} maxDistance={40} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}
