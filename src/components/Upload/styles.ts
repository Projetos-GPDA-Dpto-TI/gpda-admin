import { styled } from "@stitches/react";
import { FilePdf } from "@styled-icons/boxicons-solid";
import { PlayVideo } from "@styled-icons/foundation";

// export const BoxProgressBar = styled(`div`, {
//   marginTop: `1rem`,
//   width: `100%`,
//   height: `10px`,
//   position: `relative`,
//   backgroundColor: `#d7dae0`,
//   borderRadius: `1rem`,
//   length: `100%`,
// });

// const ProgressBar = styled(`div`, {
//   position: `absolute`,
//   height: `10px`,
//   backgroundColor: theme.colors.gold,
//   transition: `all 0.3s`,
//   borderRadius: `1rem`,
//   length: `100%`,
// });

export const CustomFilePdf = styled(FilePdf, {
  length: `100%`,
  stroke: `transparent !important`,
});

export const CustomVideo = styled(PlayVideo, {
  length: `100%`,
  stroke: `transparent !important`,
});
