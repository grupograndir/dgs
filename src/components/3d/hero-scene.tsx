import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshTransmissionMaterial, ContactShadows, Environment } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

function AbstractCrystal() {
    const mesh = useRef<THREE.Mesh>(null)

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * 0.2
            mesh.current.rotation.y += delta * 0.3
        }
    })

    return (
        <Float floatIntensity={2} rotationIntensity={1.5} speed={2}>
            <mesh ref={mesh}>
                <icosahedronGeometry args={[1, 0]} />
                <MeshTransmissionMaterial
                    backside
                    backsideThickness={1}
                    thickness={0.5}
                    roughness={0.1}
                    transmission={0.95}
                    ior={1.2}
                    chromaticAberration={0.04}
                    anisotropy={0.1}
                    distortion={0.1}
                    distortionScale={0.1}
                    temporalDistortion={0.1}
                    color="#00438F" // Bright Blue for the glass tint
                    background={new THREE.Color("#ffffff")} // White background refraction
                    resolution={1024}
                />
            </mesh>
        </Float>
    )
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 -z-10 h-full w-full bg-white">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                <color attach="background" args={["#ffffff"]} />
                <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
                <directionalLight position={[-5, 5, -5]} intensity={1} color="#a5b4fc" />
                <ambientLight intensity={0.8} />

                <AbstractCrystal />

                {/* Soft Contact Shadows for grounding */}
                <ContactShadows opacity={0.4} scale={10} blur={2} far={4} color="#0B2C5C" />
                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
