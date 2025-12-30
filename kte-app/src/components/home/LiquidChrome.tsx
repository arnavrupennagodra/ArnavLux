"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Vertex Shader
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0); // Full screen quad
  }
`;

// Fragment Shader - Liquid Metal Effect
const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  
  varying vec2 vUv;

  // Noise functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                        0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                        -0.577350269189626,  // -1.0 + 2.0 * C.x
                        0.024390243902439); // 1.0 / 41.0
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i); // Avoid truncation effects in permutation
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 st = vUv;
    
    // Adjust aspect ratio
    float aspect = uResolution.x / uResolution.y;
    // st.x *= aspect; 
    
    // Time variable
    float t = uTime * 0.2;
    
    // Domain distortion (warping) logic
    vec2 q = vec2(0.);
    q.x = snoise(st + vec2(0.0, t*0.5));
    q.y = snoise(st + vec2(1.0, t*0.5));

    vec2 r = vec2(0.);
    r.x = snoise(st + 1.0*q + vec2(1.7, 9.2) + 0.15*t*uMouse.x); // Interaction
    r.y = snoise(st + 1.0*q + vec2(8.3, 2.8) + 0.15*t*uMouse.y);

    float f = snoise(st + r);

    // Color mixing for "Liquid Metal" look
    // Base dark chrome
    vec3 color = mix(vec3(0.1, 0.1, 0.1), vec3(0.66, 0.66, 0.66), clamp(f*f*4.0, 0.0, 1.0));
    
    // Highlights (Speculars)
    color = mix(color, vec3(0.9, 0.9, 1.0), clamp(length(q), 0.0, 1.0));
    
    // Deep darks
    color = mix(color, vec3(0.0, 0.0, 0.05), clamp(length(r.x), 0.0, 1.0));

    // Optional: Add iridescent fringe
    color += vec3(0.0, 0.05, 0.1) * sin(f * 10.0 + t);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const LiquidPlane = () => {
    const meshRef = useRef<THREE.Mesh>(null);
    const { size, viewport } = useThree();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uResolution: { value: new THREE.Vector2(size.width, size.height) },
            uMouse: { value: new THREE.Vector2(0, 0) },
        }),
        []
    );

    useFrame((state) => {
        const { clock, pointer } = state;
        if (meshRef.current) {
            (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime();
            (meshRef.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.lerp(
                new THREE.Vector2(pointer.x, pointer.y),
                0.05
            );
        }
    });

    return (
        <mesh ref={meshRef}>
            <planeGeometry args={[2, 2]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </mesh>
    );
};

export function LiquidChrome() {
    return (
        <div className="absolute inset-0 w-full h-full -z-0">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                dpr={[1, 2]}
                gl={{ antialias: false, alpha: false }}
            >
                <LiquidPlane />
            </Canvas>
        </div>
    );
}
