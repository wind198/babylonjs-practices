"use client";
import { GridMaterial } from "@babylonjs/materials";
import {
  ArcRotateCamera,
  AxesViewer,
  Engine,
  HemisphericLight,
  Mesh,
  MeshBuilder,
  Scene,
  Vector3,
} from "@babylonjs/core";
import { Inspector } from "@babylonjs/inspector";
import { useCallback } from "react";
import { attachLocalAxes } from "@/lib/helpers/attach-local-axes";
import { showWorldAxis } from "@/lib/helpers/show-world-axes";
import { showGrid } from "@/lib/helpers/show-grid";

const setupArcRotateCamera = (s: Scene, canvas: HTMLCanvasElement) => {
  const camera = new ArcRotateCamera(
    "camera",
    -Math.PI / 2,
    Math.PI / 2.5,
    3,
    new Vector3(0, 0, 0),
    s
  );
  camera.attachControl(canvas, true);
};

const setupLights = (s: Scene) => {
  const light = new HemisphericLight("light1", new Vector3(0, 1, 0), s);
  light.intensity = 1;
};

const setupBox = (s: Scene) => {
  const box = MeshBuilder.CreateBox("box", {}, s);
  box.position.y = 1;
  return box;
};

/**
 * Rotates a mesh continuously based on elapsed time.
 * Uses deltaTime so rotation speed is frame-rate independent.
 */
const setupBoxRotationByTime = (
  scene: Scene,
  mesh: Mesh,
  speedRadPerSec: Vector3 = new Vector3(0, 1, 0)
) => {
  scene.onBeforeRenderObservable.add(() => {
    const deltaSeconds = scene.getEngine().getDeltaTime() / 1000;

    mesh.rotation.x += speedRadPerSec.x * deltaSeconds;
    mesh.rotation.y += speedRadPerSec.y * deltaSeconds;
    mesh.rotation.z += speedRadPerSec.z * deltaSeconds;
  });
};

export default function FirstScenePage() {
  const onCanvasReady = useCallback((canvas: HTMLCanvasElement) => {
    if (!canvas) return;
    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);

    setupArcRotateCamera(scene, canvas);
    setupLights(scene);

    const box = setupBox(scene);

    showWorldAxis(scene);

    showGrid(scene);

    attachLocalAxes(scene, box, 0.5);

    setupBoxRotationByTime(scene, box);

    Inspector.Show(scene, { embedMode: true });
    engine.runRenderLoop(() => {
      scene.render();
    });
  }, []);
  return (
    <div className="w-full h-full">
      <canvas
        className="w-full h-full"
        ref={onCanvasReady}
        id="canvas"
      ></canvas>
    </div>
  );
}
