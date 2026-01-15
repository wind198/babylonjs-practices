import {  Node, Scene } from "@babylonjs/core";
import { AxesViewer } from "@babylonjs/core";

export const attachLocalAxes = (s: Scene, mesh: Node, size = 0.5) => {
    const axes = new AxesViewer(s, size);
  
    axes.xAxis.parent = mesh;
    axes.yAxis.parent = mesh;
    axes.zAxis.parent = mesh;
  
    return axes;
  };
