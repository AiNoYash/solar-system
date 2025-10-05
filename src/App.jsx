import './App.css'
import { Canvas, useLoader } from '@react-three/fiber'
import { Stars, Sphere, OrbitControls, Environment } from '@react-three/drei'
import { Planet } from './Planet'
import * as THREE from "three"
import { useRef } from 'react'
function App() {

  const controlRef = useRef();

  const handlePlanetClick = (position) => {
    if (controlRef.current) {
      controlRef.current.target.copy(position);
    }
  }

  const texture = useLoader(THREE.TextureLoader, "./sun.jpg")

  return (
    <>
      <Canvas camera={{position:[0,20,20] ,fov:45}}>
        <Stars count={5000} depth={100} saturation={100} fade={true} speed={1} />
        <ambientLight intensity={1} />
              {/* <Environment preset="sunset" background /> */}

        <pointLight position={[0, 0, 0]} intensity={10} />
        <Sphere position={[0, 0, 0]} args={[1, 32, 32]}>
          <meshStandardMaterial map={texture} emissiveMap={texture} emissive={"orange"} emissiveIntensity={1}/>
        </Sphere>

        <Planet onClick={handlePlanetClick} filepath={"./mercury.jpg"} size={0.1} distance={2} speed={0.5} name={"mercury"} />
        <Planet onClick={handlePlanetClick} filepath={"./venus.jpg"} size={0.2} distance={3} speed={1} name={"venus"}/>
        <Planet onClick={handlePlanetClick} filepath={"./earth.jpg"} size={0.3} distance={4} speed={0.5} name={"earth"}/>
        <Planet onClick={handlePlanetClick} filepath={"./mars.jpg"} size={0.25} distance={5} speed={0.3} name={"mars"}/>
        <Planet onClick={handlePlanetClick} filepath={"./jupiter.jpg"} size={0.7} distance={6} speed={0.7} name={"jupiter"}/>
        <Planet onClick={handlePlanetClick} filepath={"./saturn.jpg"} size={0.6} distance={7} speed={1} name={"saturn"}/>
        <Planet onClick={handlePlanetClick} filepath={"./uranus.jpg"} size={0.3} distance={8} speed={0.7} name={"uranurs"}/>
        <Planet onClick={handlePlanetClick} filepath={"./neptune.jpg"} size={0.1} distance={9} speed={1.3} name={"neptune"}/>
        <OrbitControls ref={controlRef}/>
      </Canvas>
    </>
  )
}

export default App
