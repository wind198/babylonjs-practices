import { create } from "zustand";
import { ShadowGenerator } from "@babylonjs/core";
import { Scene } from "@babylonjs/core";

export type HomeStore = {
    shadowGenerator: ShadowGenerator | null;
    setShadowGenerator: (shadowGenerator: ShadowGenerator) => void;
    scene: Scene | null;
    setScene: (scene: Scene) => void;
}
export const useHomeStore = create<HomeStore>((set) => ({
    shadowGenerator: null,
    setShadowGenerator: (shadowGenerator: ShadowGenerator) => set({ shadowGenerator }),
    scene: null,
    setScene: (scene: Scene) => set({ scene }),
}));