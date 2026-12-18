import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MeshDistortMaterial,
  Float,
  Sparkles,
  OrbitControls,
} from "@react-three/drei";

import { useTheme } from "../context/ThemeContext";

/* Generated once at module load — kept outside component render for purity */
function generateParticlePositions(count) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 3.2 + Math.random() * 2.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = radius * Math.cos(phi);
  }
  return arr;
}

const PARTICLE_POSITIONS = generateParticlePositions(260);

/* Soft rotating particle field that drifts behind the main shape */
function ParticleField({ dark }) {
  const points = useRef();
  const positions = PARTICLE_POSITIONS;

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.035;
      points.current.rotation.x += delta * 0.012;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color={dark ? "#c4b5fd" : "#7c3aed"}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

/* Central interactive geometric emblem — an abstract, code-inspired knot */
function CenterEmblem({ dark }) {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh castShadow>
          <torusKnotGeometry args={[1.05, 0.32, 220, 32, 2, 3]} />
          <MeshDistortMaterial
            color={dark ? "#8b5cf6" : "#7c3aed"}
            emissive={dark ? "#4c1d95" : "#5b21b6"}
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.65}
            distort={0.22}
            speed={1.6}
          />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={1.1} floatIntensity={1.4}>
        <mesh position={[1.7, 1.1, -0.6]} scale={0.22}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={dark ? "#ec4899" : "#f472b6"}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.8} floatIntensity={1.1}>
        <mesh position={[-1.6, -1.2, -0.4]} scale={0.16}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={dark ? "#60a5fa" : "#3b82f6"}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Scene({ dark }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.5 : 0.7} />
      <directionalLight position={[4, 5, 5]} intensity={dark ? 1.1 : 1.4} />
      <pointLight
        position={[-4, -3, -2]}
        intensity={dark ? 0.6 : 0.4}
        color={dark ? "#a78bfa" : "#ec4899"}
      />

      <ParticleField dark={dark} />
      <Sparkles
        count={40}
        scale={5.5}
        size={2.2}
        speed={0.3}
        opacity={0.6}
        color={dark ? "#c4b5fd" : "#a78bfa"}
      />
      <CenterEmblem dark={dark} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 2 - 0.6}
        maxPolarAngle={Math.PI / 2 + 0.6}
      />
    </>
  );
}

function Hero3D() {
  const theme = useTheme();
  const dark = theme?.darkMode ?? false;

  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <Scene dark={dark} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Hero3D;
