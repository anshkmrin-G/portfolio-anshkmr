import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function GlassSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const icosaGeo = useMemo(() => new THREE.IcosahedronGeometry(1.45, 0), []);
  const wireGeo = useMemo(() => new THREE.EdgesGeometry(icosaGeo), [icosaGeo]);
  const innerGeo = useMemo(() => new THREE.OctahedronGeometry(0.82, 0), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetRotY = reducedMotion ? 0.35 : t * 0.14 + pointer.x * 0.42;
      const targetRotX = reducedMotion ? 0.15 : Math.sin(t * 0.25) * 0.14 - pointer.y * 0.3;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 2.5
      );
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = -t * 0.38;
      coreRef.current.rotation.z = t * 0.22;
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = 1.18 + Math.sin(t * 0.3) * 0.08;
    }

    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.z = -t * 0.13;
      ring2Ref.current.rotation.y = t * 0.1;
    }

    if (outerRef.current && !reducedMotion) {
      outerRef.current.rotation.y = Math.sin(t * 0.18) * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[1.45, 0.05, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.22}
        floatIntensity={reducedMotion ? 0 : 0.55}
      >
        {/* Primary crystalline glass shell */}
        <mesh ref={outerRef} geometry={icosaGeo}>
          <meshPhysicalMaterial
            color="#d8e5d8"
            metalness={0.08}
            roughness={0.08}
            transmission={0.92}
            ior={1.48}
            thickness={1.4}
            envMapIntensity={1.65}
            transparent
            opacity={0.95}
            attenuationColor="#8b9eff"
            attenuationDistance={3.2}
          />
        </mesh>

        {/* Precision edge wireframe */}
        <lineSegments geometry={wireGeo} scale={1.008}>
          <lineBasicMaterial color="#38BDF8" transparent opacity={0.28} />
        </lineSegments>

        {/* Inner floating iridescent core */}
        <mesh ref={coreRef} geometry={innerGeo}>
          <meshPhysicalMaterial
            color="#111914"
            metalness={0.85}
            roughness={0.18}
            emissive="#38BDF8"
            emissiveIntensity={0.42}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Translucent glass torus orbital rings */}
        <mesh ref={ringRef} rotation={[1.18, 0.3, 0]}>
          <torusGeometry args={[2.22, 0.024, 24, 128]} />
          <meshPhysicalMaterial
            color="#8b9eff"
            metalness={0.4}
            roughness={0.15}
            emissive="#8b9eff"
            emissiveIntensity={0.48}
            transparent
            opacity={0.72}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.55, -0.75, 0.4]}>
          <torusGeometry args={[2.68, 0.012, 16, 128]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            metalness={0.3}
            roughness={0.2}
            emissive="#38BDF8"
            emissiveIntensity={0.35}
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Satellite frosted shards */}
        {[
          { pos: [2.25, 0.82, 0.4] as [number, number, number], s: 0.22, c: '#38BDF8' },
          { pos: [-2.05, -0.95, 0.7] as [number, number, number], s: 0.18, c: '#8b9eff' },
          { pos: [0.4, 2.08, -0.8] as [number, number, number], s: 0.16, c: '#a78bfa' },
          { pos: [-1.4, 1.35, -1.1] as [number, number, number], s: 0.13, c: '#f4f7f2' },
        ].map((shard, idx) => (
          <mesh key={idx} position={shard.pos} rotation={[idx * 0.9, idx * 1.2, 0.4]}>
            <octahedronGeometry args={[shard.s, 0]} />
            <meshPhysicalMaterial
              color={shard.c}
              metalness={0.35}
              roughness={0.12}
              transmission={0.6}
              thickness={0.4}
              emissive={shard.c}
              emissiveIntensity={0.22}
              transparent
              opacity={0.85}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

function AtmosphericParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 260;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const lime = new THREE.Color('#38BDF8');
    const blue = new THREE.Color('#8b9eff');
    const white = new THREE.Color('#f4f7f2');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = (Math.random() - 0.5) * 7.5;
      pos[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 2;

      const pick = Math.random();
      const c = pick < 0.25 ? lime : pick < 0.52 ? blue : white;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.025;
    pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        vertexColors
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

interface HeroSceneProps {
  reducedMotion: boolean;
}

export function HeroScene({ reducedMotion }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.1, 6.9], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.4} color="#dfe7de" />
      <directionalLight position={[6, 5, 5]} intensity={1.6} color="#f4f7f2" />
      <pointLight position={[-4.5, 2.8, 3]} intensity={18} distance={14} color="#8b9eff" />
      <pointLight position={[4.2, -2.6, 3.5]} intensity={16} distance={12} color="#38BDF8" />
      <pointLight position={[0, -4, -3]} intensity={10} distance={14} color="#a78bfa" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={1.9}
          position={[0, 6, 4]}
          scale={8}
          color="#f4f7f2"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[6, 1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 6, 1]}
          color="#38BDF8"
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[-6, 2, -1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 5, 1]}
          color="#8b9eff"
        />
        <Lightformer
          form="circle"
          intensity={1.4}
          position={[0, -5, 2]}
          scale={6}
          color="#a78bfa"
        />
      </Environment>

      <GlassSculpture reducedMotion={reducedMotion} />
      <AtmosphericParticles reducedMotion={reducedMotion} />
    </Canvas>
  );
}

export default HeroScene;
