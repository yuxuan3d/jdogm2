
import { CameraControls, Environment } from "@react-three/drei"
import { useControls } from "leva"
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import { Water } from "./components/Water"
import { Terrain } from "./components/Terrain"


function App() {

  const { BACKGROUND } = useControls("Sky", {
    BACKGROUND: { value: "#fcffdc", label: "Background" }
  })

  return (
    <>
      <div id="canvas-container">
        <Canvas camera={{ position: [30, 10, -30], fov: 35 }} shadows>
          <Environment preset="forest" environmentIntensity={0.5} />
          <ambientLight intensity={1.0} />
          <directionalLight
            position={[13, 5, 5]}
            castShadow
            intensity={2.5}
            shadow-mapSize={[1024, 1024]}
          >
            <orthographicCamera
              attach="shadow-camera"
              left={-30}
              right={30}
              top={30}
              bottom={-30}
            />
          </directionalLight>

          <CameraControls
            maxPolarAngle={Math.PI / 2.2}
            maxDistance={80}
            minDistance={15}
          />

          <color attach="background" args={["linear-gradient(90deg,rgba(42, 123, 155, 1) 0%, rgba(87, 199, 133, 1) 50%, rgba(237, 221, 83, 1) 100%)"]} />
          <fog attach="fog" args={[BACKGROUND, 50, 150]} />

          <Water />
          <Terrain />


          <AdaptiveDpr pixelated />

        </Canvas>
      </div>
    </>
  )
}

export default App
