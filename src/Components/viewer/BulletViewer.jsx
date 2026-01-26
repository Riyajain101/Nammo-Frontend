import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

function BulletModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />;
}

export default function BulletViewer() {
  return (
    <div className="viewer-container h-100 w-100">
      <Canvas camera={{ position: [0, 20, 20] }}>
        <Suspense fallback={null}>
          <Environment preset="city" />
          <BulletModel url="/model/blt.glb" />
          <OrbitControls enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
