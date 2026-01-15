"use client";

import { attachLocalAxes } from "@/lib/helpers/attach-local-axes";
import { showGrid } from "@/lib/helpers/show-grid";
import { showWorldAxis } from "@/lib/helpers/show-world-axes";
import {
  ArcRotateCamera,
  Engine,
  HemisphericLight,
  ImportMeshAsync,
  Scene,
  Vector3,
} from "@babylonjs/core";
import { Inspector } from "@babylonjs/inspector";
import { useCallback } from "react";

const setupArcRotateCamera = (s: Scene, canvas: HTMLCanvasElement) => {
  const camera = new ArcRotateCamera(
    "camera",
    -Math.PI / 2,
    Math.PI / 2.5,
    15,
    new Vector3(0, 0, 0),
    s
  );
  camera.attachControl(canvas, true);
};

const setupLights = (s: Scene) => {
  const light = new HemisphericLight("light1", new Vector3(0, 1, 0), s);
  light.intensity = 1;
};

const importModels = async (s: Scene) => {
  const importResult = await ImportMeshAsync(
    "https://assets.babylonjs.com/meshes/both_houses_scene.babylon",
    s,
    {
      meshNames: ["ground", "semi_house"],
    }
  );

  return importResult;
};

export default function FirstScenePage() {
  const onCanvasReady = useCallback((canvas: HTMLCanvasElement) => {
    if (!canvas) return;
    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);

    setupArcRotateCamera(scene, canvas);
    setupLights(scene);

    showWorldAxis(scene);

    // showGrid(scene);

    importModels(scene).then((result) => {
      console.log(result);
      result.meshes.forEach((mesh) => {
        attachLocalAxes(scene, mesh, 0.5);
      });
    });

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
