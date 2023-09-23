import { styled } from "@stitches/react";

export const EmptyStateStyled = styled(`div`, {
  padding: `1rem 1rem 2rem 1rem`,
  display: `flex`,
  alignItems: `center`,
  justifyContent: `center`,
  marginTop: `2em`,
  "& p": {
    textAlign: `center`,
    fontSize: `1em`,
    color: `#fff`,
  },
});
