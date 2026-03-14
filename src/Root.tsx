import { Composition } from 'remotion';
import { HireFlowIntro } from './HireFlowIntro';
import { FeatureShowcase } from './FeatureShowcase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 20 second product intro at 30fps = 600 frames */}
      <Composition
        id="HireFlowIntro"
        component={HireFlowIntro}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 20 second feature showcase at 30fps = 600 frames */}
      <Composition
        id="FeatureShowcase"
        component={FeatureShowcase}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* Horizontal version for YouTube/Twitter */}
      <Composition
        id="HireFlowIntro-Landscape"
        component={HireFlowIntro}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      <Composition
        id="FeatureShowcase-Landscape"
        component={FeatureShowcase}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
