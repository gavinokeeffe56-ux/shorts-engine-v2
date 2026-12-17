import {Composition} from "remotion";
import {StyleTest} from "./scenes/StyleTest";
import {Episode, calculateEpisodeMetadata} from "./scenes/Episode";
import type {EpisodeProps, Storyboard} from "./engine/timeline";
import {VIDEO} from "./style/theme";
import armada from "../../content/armada/storyboard.json";

// Local preview props: no audio, timing estimated from the text.
// The render workflow passes real props (whisper word timing, voiceover, sound library).
const previewProps: EpisodeProps = {storyboard: armada as Storyboard, words: null, audio: {lib: {}}};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Episode"
        component={Episode}
        durationInFrames={1800}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={previewProps}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="StyleTest"
        component={StyleTest}
        durationInFrames={300}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{audioSrc: undefined as string | undefined, audioRate: 1}}
      />
    </>
  );
};
