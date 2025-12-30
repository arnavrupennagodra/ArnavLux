"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Image, ScrollControls, useScroll, Text, Float, Stars } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { useRouter } from "next/navigation";
import { products } from "@/data/products";

function HolographicCard({ product, index, total }: { product: any; index: number; total: number }) {
    const group = useRef<THREE.Group>(null);
    const scroll = useScroll();
    const router = useRouter();
    const [hovered, setHovered] = useState(false);

    // Randomize initial positions slightly for organic feel
    const randomOffset = useMemo(() => Math.random() * 2 - 1, []);

    useFrame((state, delta) => {
        if (!group.current) return;

        // Tunnel Parameters
        const zGap = 8;
        const zLength = total * zGap;

        // Calculate Base Z based on index
        // Items start far away (-Z) and come closer (+Z)
        const initialZ = -index * zGap;

        // Scroll offset (0 to 1) moves the whole tunnel forward by zLength
        // We add a tailored offset so the first item starts visible
        const zOffset = scroll.offset * zLength;

        let currentZ = initialZ + zOffset;

        // Infinite Loop Logic: If item passes camera, send it to back
        // Camera is at 0 or 5. Let's say loop point is at Z=5.
        // if (currentZ > 5) {
        //     currentZ -= zLength;
        // }
        // For a simple 'archive', let's just let them scroll past.

        // Spiral / Helix layout
        const radius = 6;
        const angle = index * 0.5 + (scroll.offset * Math.PI);

        group.current.position.z = currentZ;
        group.current.position.x = Math.sin(angle) * radius;
        group.current.position.y = Math.cos(angle) * radius * 0.5; // Flatter spiral

        // Rotate to face inward/forward
        group.current.rotation.z = -angle;
        group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1; // Gentle sway

        // Scale on hover
        const targetScale = hovered ? 1.4 : 1;
        group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
    });

    return (
        <group ref={group}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                <Image
                    url={product.image}
                    scale={[5, 7]} // Portrait ratio
                    onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                    onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
                    onClick={() => router.push(`/products/${product.id}`)}
                    transparent
                    opacity={hovered ? 1 : 0.7}
                    toneMapped={false}
                />

                <Text
                    position={[0, -4, 0]}
                    fontSize={hovered ? 0.6 : 0.4}
                    color={hovered ? "#22d3ee" : "white"} // Cyan on hover
                    anchorX="center"
                    anchorY="middle"
                    // font="/fonts/Rajdhani-Bold.ttf" // Use default to avoid errors if missing
                    fillOpacity={hovered ? 1 : 0.6}
                >
                    {product.name.toUpperCase()}
                </Text>
            </Float>
        </group>
    );
}

export function HolographicGrid({ items = products }) {
    return (
        <div className="h-full w-full absolute inset-0">
            {/* Overlay UI */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-2 mix-blend-difference">THE VAULT</h1>
                <p className="text-cyan-400 font-mono text-xs tracking-[0.5em] animate-pulse">SCROLL TO NAVIGATE TIME TUNNEL</p>
            </div>

            <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true }}>
                <color attach="background" args={['#000']} />

                {/* Visual Environment */}
                <fog attach="fog" args={['#000', 5, 25]} />
                <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#22d3ee" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />

                <ScrollControls pages={items.length / 2} damping={0.2}>
                    {items.map((product, i) => (
                        <HolographicCard key={product.id} product={product} index={i} total={items.length} />
                    ))}
                </ScrollControls>
            </Canvas>
        </div>
    );
}
