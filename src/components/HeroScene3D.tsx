import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NeuralDataField({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const { positions, linePositions, colors } = useMemo(() => {
    const count = 96;
    const pts: THREE.Vector3[] = [];
    const posArr = new Float32Array(count * 3);
    const colArr = new Float32Array(count * 3);
    const crimson = new THREE.Color('#C93842');
    const cyan = new THREE.Color('#38BDF8');
    const ivory = new THREE.Color('#F2ECE1');

    for (let i = 0; i < count; i++) {
      // Deterministic golden-spiral sphere distribution for clean data-node aesthetic
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.6 + (i % 5) * 0.28;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      const z = radius * Math.cos(phi);

      pts.push(new THREE.Vector3(x, y, z));
      posArr[i * 3] = x;
      posArr[i * 3 + 1] = y;
      posArr[i * 3 + 2] = z;

      const c = i % 7 === 0 ? cyan : i % 3 === 0 ? crimson : ivory;
      colArr[i * 3] = c.r;
      colArr[i * 3 + 1] = c.g;
      colArr[i * 3 + 2] = c.b;
    }

    const segments: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.38) {
          segments.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      positions: posArr,
      linePositions: new Float32Array(segments),
      colors: colArr,
    };
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08 + state.pointer.x * 0.16;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.08 + state.pointer.y * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.09;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.055} vertexColors transparent opacity={0.85} sizeAttenuation />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#9E232B" transparent opacity={0.22} />
      </lineSegments>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.85, 0.008, 12, 96]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.22} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.35, 0]}>
        <torusGeometry args={[3.25, 0.007, 12, 96]} />
        <meshBasicMaterial color="#C93842" transparent opacity={0.24} />
      </mesh>
    </group>
  );
}

export function HeroScene3D() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const fallback = (
    <div
      className="absolute inset-0 pointer-events-none opacity-60"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(158,35,43,0.22) 0%, rgba(56,189,248,0.08) 40%, transparent 70%)',
      }}
    />
  );

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <NeuralDataField reducedMotion={reducedMotion} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
