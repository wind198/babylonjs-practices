import { AxesViewer, Scene } from "@babylonjs/core";

export const showWorldAxis = (s: Scene) => {
   return new AxesViewer(s, 1); // size = 1
  };