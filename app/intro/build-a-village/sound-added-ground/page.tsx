"use client";

import { attachLocalAxes } from "@/lib/helpers/attach-local-axes";
import { showGrid } from "@/lib/helpers/show-grid";
import { showWorldAxis } from "@/lib/helpers/show-world-axes";
import {
  ArcRotateCamera,
  CreateAudioEngineAsync,
  CreateSoundAsync,
  CreateStreamingSoundAsync,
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

// stream a long audio file and play it in a loop as background music
const initBackgroundAudio = async (s: Scene) => {
  const audioEngine = await CreateAudioEngineAsync();
  console.log(audioEngine);
  await audioEngine.unlockAsync();

  const result = await CreateStreamingSoundAsync(
    "backgroundMusic",
    "https://amf-ms.github.io/AudioAssets/cc-music/electronic/Soulsonic--No.mp3",
    { autoplay: true, loop: true },
    audioEngine
  );

  console.log(result);
  return result;
};

// play a fully downloaded sound at a interval
const initPlayedAtIntervalAudio = async (s: Scene) => {
  const audioEngine = await CreateAudioEngineAsync();
  await audioEngine.unlockAsync();

  const sound = await CreateSoundAsync("bounce", "https://playground.babylonjs.com/sounds/bounce.wav")
  setInterval(() => {
    sound.play();
  }, 3000);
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

    // initBackgroundAudio(scene)
    initPlayedAtIntervalAudio(scene)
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
