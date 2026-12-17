import {Composition} from "remotion";
import {StyleTest} from "./scenes/StyleTest";
import {VIDEO} from "./style/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
