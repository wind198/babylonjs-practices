import { GridMaterial } from "@babylonjs/materials";
import { Scene } from "@babylonjs/core";
import { MeshBuilder } from "@babylonjs/core";

export const showGrid = (s: Scene) => {
    const ground = MeshBuilder.CreateGround("grid", { width: 10, height: 10 }, s);
    const grid = new GridMaterial("gridMat", s);
  
    grid.majorUnitFrequency = 2;
    grid.minorUnitVisibility = 0.5;
    grid.gridRatio = 1;
    grid.backFaceCulling = false;
  
    ground.material = grid;
  };
