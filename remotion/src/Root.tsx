import React from "react";
import { Composition } from "remotion";
import { SunshineSkywayShort, SUNSHINE_SKYWAY_FRAMES } from "./videos/sunshine-skyway/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SunshineSkywayShort" component={SunshineSkywayShort} durationInFrames={SUNSHINE_SKYWAY_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
