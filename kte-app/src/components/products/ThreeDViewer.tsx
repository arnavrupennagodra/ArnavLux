"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stage, Float, Environment, ContactShadows } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

// A substitute placeholder for a real product model.
// In a real app, we would load a .glb file here.
function LuxuryPlaceholder(props: any) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle slow rotation
            meshRef.current.rotation.y += 0.005;
            // Bobbing is handled by Float
        }
    });

    return (
        <group {...props}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.3, 128, 32]} />
                <meshStandardMaterial
                    color="#E2E8F0" // Platinum
                    roughness={0.1}
                    metalness={1}
                    envMapIntensity={1.5}
                />
            </mesh>
        </group>
    );
}

export default function ThreeDViewer() {
    return (
        <div className="w-full h-full min-h-[500px] cursor-grab active:cursor-grabbing">
            <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />

                    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                        <LuxuryPlaceholder />
                    </Float>

                    {/* Lighting setup for that studio look */}
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-bias={-0.0001} intensity={2} />

                    <ContactShadows resolution={1024} scale={10} blur={1} opacity={0.5} far={10} color="#000000" />
                </Suspense>

                <OrbitControls
                    autoRotate={false}
                    enableZoom={true}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 1.5}
                />
            </Canvas>
        </div>
    );
}
