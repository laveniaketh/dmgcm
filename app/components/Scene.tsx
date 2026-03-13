import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import NixieTube from "./NixieTube";

type SceneProps = {
    digit: number;
};

const Scene = ({ digit }: SceneProps) => {
    return (
        <Canvas camera={{ position: [0, .8, 4], fov: 40 }}>
            <ambientLight intensity={3} color="yellow" />
            <directionalLight position={[5, 5, 5]} intensity={2} />
            <directionalLight position={[-5, 5, -5]} intensity={2} />
            {/* <directionalLight position={[0, -5, 5]} intensity={2} /> */}
            <OrbitControls
                enablePan={false}
                enableZoom={false}
                enableRotate={false}
                maxDistance={20}
                minDistance={5}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={Math.PI / 2}
            />

            <NixieTube digit={digit} scale={1.32} position={[0, -0.02, 0]} />
            <EffectComposer>
                <Bloom
                    intensity={1}
                    luminanceThreshold={0.1}
                    luminanceSmoothing={0.5}
                    mipmapBlur
                />
            </EffectComposer>
        </Canvas>
    );
};

export default Scene;
