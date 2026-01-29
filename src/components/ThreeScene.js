"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useState, useRef, useMemo } from "react";
import * as THREE from "three";

export default function ThreeScene() {
    return (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, background: '#050505' }}>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <fog attach="fog" args={['#050505', 0, 3]} />
                <ParticleField />
            </Canvas>
        </div>
    );
}

function ParticleField() {
    const ref = useRef();

    // Create particles in a tube/tunnel shape for "journey" effect
    const particles = useMemo(() => {
        const count = 3000;
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);

            // Random distribution
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return positions;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            // Rotation for dynamic feel
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;

            // Mouse parallax
            const { mouse } = state;
            ref.current.rotation.x += (mouse.y * 0.05 - ref.current.rotation.x) * delta;
            ref.current.rotation.y += (mouse.x * 0.05 - ref.current.rotation.y) * delta;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#c4ff0d"
                    size={0.015} // Slightly larger for neon glow feel
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
}
