import { styled } from "@stitches/react";

export const Content = styled(`div`, {
  height: `calc(100vh - 80px)`,
  width: `100%`,
  overflowY: `auto`,

  "&::-webkit-scrollbar": {
    display: `none`,
  },
});
