"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { CharacterFrame } from "../CharacterFrame";

type CharacterViewerProps = {
  modelUrl: string;
  username: string;
};

export const CharacterViewer = ({
  modelUrl,
  username,
}: CharacterViewerProps) => {
  const { scene } = useGLTF(modelUrl, false);

  return (
    <CharacterFrame>
      <div
        className="h-full w-full"
        role="img"
        aria-label={`${username}'s character`}
      >
        {/* Below lg, touches pass through so swiping still scrolls the page */}
        <Canvas
          className="max-lg:pointer-events-none!"
          flat
          camera={{ position: [0, 0.9, 2.6], fov: 45 }}
        >
          <primitive object={scene} />
          <OrbitControls
            target={[0, 0.75, 0]}
            enablePan={false}
            enableZoom={false}
            autoRotate
          />
        </Canvas>
      </div>
    </CharacterFrame>
  );
};
