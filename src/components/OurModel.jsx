import React, { Suspense } from 'react'
import { Canvas } from "@react-three/fiber"
import { useGLTF, PresentationControls, Stage } from "@react-three/drei"


function Model(props){
    // absolute path so it also resolves from nested routes
    const {scene} = useGLTF('/bitcoin.glb')
    return <primitive object={scene} {...props} />
}

// If the 3D model file is missing or WebGL is unavailable, hide the model
// instead of crashing the whole page.
class ModelErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn('3D model could not be shown:', error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const OurModel = () => {
  return (
    <ModelErrorBoundary>
    <div>
           <Canvas dpr={[1,2]} shadows camera={{fov: 45}} style={{position:"absolute", top:"7%"}}  >

        <color attach="background" args={['#101010']} />
        <ambientLight intensity={-1}  />

        <PresentationControls speed={1.5} global zoom={.5} polar={[-0.1, Math.PI / 4]} >
          <Stage environment={null} >
          <Suspense fallback={null}>
          <Model scale={0.01} />
          </Suspense>
          </Stage>
        </PresentationControls>
      </Canvas>
    </div>
    </ModelErrorBoundary>
  )
}

export default OurModel
