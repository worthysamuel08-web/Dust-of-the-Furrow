import { Composition, Folder } from "remotion";
import { Main } from "./Main";
import { RigPreview } from "./dev/RigPreview";
import { StyleTest, STYLE_TEST_DURATION } from "./dev/StyleTest";
import { Scene1 } from "./scenes/scene1/Scene1";
import { SCENE1_DURATION, SCENE1_FPS } from "./scenes/scene1/timeline";
import { AnyScene, Documentary, makeScenePreview } from "./film/Documentary";
import { FILM_DURATION, FILM_FPS, FILM_SCENES } from "./film/scenes";
import { SCENE2_DURATION, SCENE2_FPS } from "./scenes/scene2/timeline";
import { PoseSheet } from "./shorts/airpocket/PoseSheet";
import { ThumbAirPocket, ThumbJuliane } from "./shorts/Thumbnails";
import { BWD_DURATION, BWD_FPS, BroWentDark } from "./shorts/browentdark/BroWentDark";
import { PS2_DURATION, PS2_FPS, PS2Test } from "./ps2/PS2Test";
import { NYOS_DURATION, NYOS_FPS, Nyos } from "./shorts/nyos/Nyos";
import { CHICKEN_DURATION, CHICKEN_FPS, ChickenRanking } from "./shorts/chicken/ChickenRanking";
import { CastSheet } from "./shorts/juliane/CastSheet";
import { JULIANE_DURATION, JULIANE_FPS, Juliane } from "./shorts/juliane/Juliane";
import { AIRPOCKET_DURATION, AIRPOCKET_FPS, AirPocket } from "./shorts/airpocket/AirPocket";

const Scene2Preview = makeScenePreview(2);
const NARRATION_ON = { showNarration: true };
/** The finished film: voice-over, no burned-in subtitles (set showNarration: true to add them). */
const FILM_PROPS = { showNarration: false, withVoice: true };

export const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Dust-of-the-Furrow">
        {/* Full quality */}
        <Composition
          id="Scene1-SoilOf1320"
          component={Scene1}
          durationInFrames={SCENE1_DURATION}
          fps={SCENE1_FPS}
          width={1920}
          height={1080}
        />
        {/* Same scene at 720p — faster previews and renders on older PCs */}
        <Composition
          id="Scene1-SoilOf1320-720p"
          component={Scene1}
          durationInFrames={SCENE1_DURATION}
          fps={SCENE1_FPS}
          width={1280}
          height={720}
        />
        {/* Scene 2 on its own (narration subtitles on by default; set showNarration to false for a clean render) */}
        <Composition
          id="Scene2-ThreePromises"
          component={Scene2Preview}
          durationInFrames={SCENE2_DURATION}
          fps={SCENE2_FPS}
          width={1920}
          height={1080}
          defaultProps={NARRATION_ON}
        />
        <Composition
          id="Scene2-ThreePromises-720p"
          component={Scene2Preview}
          durationInFrames={SCENE2_DURATION}
          fps={SCENE2_FPS}
          width={1280}
          height={720}
          defaultProps={NARRATION_ON}
        />
        {/* Any single scene, 1–56: set the "scene" prop (e.g. --props='{"scene":25}') */}
        <Composition
          id="Scene"
          component={AnyScene}
          durationInFrames={300}
          fps={FILM_FPS}
          width={1280}
          height={720}
          defaultProps={{ scene: 3, showNarration: true, withVoice: true }}
          calculateMetadata={({ props }) => ({
            durationInFrames: FILM_SCENES.find((s) => s.number === props.scene)?.durationInFrames ?? 300,
          })}
        />
        {/* The whole film: all 56 scenes in order (src/film/scenes.ts) */}
        <Composition
          id="Documentary"
          component={Documentary}
          durationInFrames={FILM_DURATION}
          fps={FILM_FPS}
          width={1920}
          height={1080}
          defaultProps={FILM_PROPS}
        />
        <Composition
          id="Documentary-720p"
          component={Documentary}
          durationInFrames={FILM_DURATION}
          fps={FILM_FPS}
          width={1280}
          height={720}
          defaultProps={FILM_PROPS}
        />
      </Folder>
      <Folder name="Air-Pocket">
        {/* The short: 1080x1920 vertical, voice + captions + sound */}
        <Composition id="AirPocket" component={AirPocket} durationInFrames={AIRPOCKET_DURATION} fps={AIRPOCKET_FPS} width={1080} height={1920} defaultProps={{ captions: true, audio: true }} />
        <Composition id="AirPocket-540p" component={AirPocket} durationInFrames={AIRPOCKET_DURATION} fps={AIRPOCKET_FPS} width={540} height={960} defaultProps={{ captions: true, audio: true }} />
        <Composition id="AirPocket-Thumbnail" component={ThumbAirPocket} durationInFrames={1} fps={30} width={1080} height={1920} />
        <Composition id="Harrison-PoseSheet" component={PoseSheet} durationInFrames={1} fps={30} width={2400} height={1500} />
      </Folder>
      <Folder name="Juliane">
        {/* "The Girl Who Fell From the Sky": 1080x1920 vertical, voice + captions + sound */}
        <Composition id="Juliane" component={Juliane} durationInFrames={JULIANE_DURATION} fps={JULIANE_FPS} width={1080} height={1920} defaultProps={{ captions: true, audio: true }} />
        <Composition id="Juliane-540p" component={Juliane} durationInFrames={JULIANE_DURATION} fps={JULIANE_FPS} width={540} height={960} defaultProps={{ captions: true, audio: true }} />
        <Composition id="Juliane-Thumbnail" component={ThumbJuliane} durationInFrames={1} fps={30} width={1080} height={1920} />
        <Composition id="Juliane-CastSheet" component={CastSheet} durationInFrames={1} fps={30} width={2400} height={1500} />
      </Folder>
      <Folder name="Bro-Went-Dark">
        {/* two-character dialogue skit, 1080x1920 */}
        <Composition id="BroWentDark" component={BroWentDark} durationInFrames={BWD_DURATION} fps={BWD_FPS} width={1080} height={1920} defaultProps={{ audio: true }} />
      </Folder>
      <Folder name="Chicken-Ranking">
        {/* re-edit of the user's "Ranking The Funniest Chicken Scream" Short */}
        <Composition id="ChickenRanking" component={ChickenRanking} durationInFrames={CHICKEN_DURATION} fps={CHICKEN_FPS} width={1080} height={1920} />
      </Folder>
      <Folder name="Lake-Nyos">
        {/* TRUE STORY: The Lake That Killed a Village in One Night — 1080x1920 */}
        <Composition id="LakeNyos" component={Nyos} durationInFrames={NYOS_DURATION} fps={NYOS_FPS} width={1080} height={1920} defaultProps={{ captions: true, audio: true }} />
      </Folder>
      <Folder name="PS2-Style">
        {/* rendered small on purpose; scripts/render-ps2.sh enlarges it with hard pixels to 1080x1920 */}
        <Composition id="PS2Test" component={PS2Test} durationInFrames={PS2_DURATION} fps={PS2_FPS} width={360} height={640} />
      </Folder>
      <Folder name="Dev">
        <Composition id="StyleTest-Silhouette" component={StyleTest} durationInFrames={STYLE_TEST_DURATION} fps={30} width={1920} height={1080} />
        <Composition id="Character-RigPreview" component={RigPreview} durationInFrames={180} fps={30} width={1280} height={720} />
      </Folder>
      <Composition
        id="Main"
        component={Main}
        durationInFrames={FPS * 8}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          captionsFile: "captions.json",
          audioFile: "audio.mp3",
        }}
      />
    </>
  );
};
