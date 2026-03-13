import React from "react";
import { useGLTF, useAnimations } from "@react-three/drei";

const digitPositions = {
  0: [0, 0.351, 0.309],
  1: [0, 0.337, 0.281],
  2: [-0.004, 0.38, 0.214],
  3: [0.001, 0.404, 0.139],
  4: [0.006, 0.309, 0.055],
  5: [0.001, 0.389, -0.014],
  6: [-0.001, 0.359, -0.08],
  7: [0.005, 0.44, -0.158],
  8: [0, 0.38, -0.243],
  9: [-0.013, 0.343, -0.321],
};

function NixieTube({ digit = 1, ...props }) {
  const group = React.useRef();
  const { nodes, materials, animations } = useGLTF(
    "/models/nixie_tube_test_04.glb",
  );
  const { actions } = useAnimations(animations, group);
  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Scene">
        <mesh
          name="Cylinder"
          geometry={nodes.Cylinder.geometry}
          material={materials["METAL SILVER"]}
        />
        <mesh
          name="Cylinder001"
          geometry={nodes.Cylinder001.geometry}
          material={materials["METAL SILVER"]}
          position={[0, 0.043, 0]}
          scale={0.694}
        />
        <mesh
          name="pCylinder39"
          geometry={nodes.pCylinder39.geometry}
          material={materials.copper}
          position={[0, 0.296, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[0.404, 0.404, 0.377]}
        />
        <mesh
          name="pCylinder38"
          geometry={nodes.pCylinder38.geometry}
          material={materials.Glass}
          rotation={[1.556, 0, 0]}
          scale={[0.454, 0.454, 0.327]}
        />

        {/* Dark (unlit) digit meshes */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <mesh
            key={`dark-${d}`}
            name={`${d}001`}
            geometry={nodes[`${d}001`].geometry}
            // material={materials.BLACK}
            position={digitPositions[d]}
          >
            <meshStandardMaterial color="black" transparent opacity={0.35} />
          </mesh>
        ))}

        {/* Lit digit meshes — only the active digit is visible */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <mesh
            key={`light-${d}`}
            name={`${d}002`}
            geometry={nodes[`${d}002`].geometry}
            position={digitPositions[d]}
            scale={d === digit ? 1 : 0}
          >
            <meshStandardMaterial
              color="#ff6a00"
              emissive="#ff4500"
              emissiveIntensity={3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

useGLTF.preload("/models/nixie_tube_test_04.glb");
export default NixieTube;
