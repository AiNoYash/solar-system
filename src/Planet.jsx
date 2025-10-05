import { Sphere , Html} from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from 'three' // We need to import the three library
import { useRef } from "react";
import { positionViewDirection } from "three/tsl";

export function Planet({ onClick, size, distance, filepath, speed, name}) {
    
    const handleClick = () => {
        const position = new THREE.Vector3();
        meshRef.current.getWorldPosition(position);
        onClick(position);
    };

    const texture = useLoader(THREE.TextureLoader, filepath);
    const meshRef = useRef();

    useFrame((state, delta)=>{

        const elapsedTime = state.clock.getElapsedTime();

        meshRef.current.position.x = Math.cos(elapsedTime* speed) * distance;
        meshRef.current.position.z = Math.sin(elapsedTime* speed) * distance;

        meshRef.current.rotation.y += 0.005;
    });

    return(
        <mesh onClick={handleClick} ref={meshRef} position={[distance, 0, 0]}>
            <Sphere args={[size, 32, 32]}>
                <meshStandardMaterial map={texture} />
            </Sphere>


            <Html>
                <div className="planet-label">
                  {name}
                </div>
            </Html>
        </mesh>
    );

}