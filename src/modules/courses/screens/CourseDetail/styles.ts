import { styled } from "@stitches/react";
import { theme } from "@global-libs/theme";

export const Container = styled(`div`, {
  display: `flex`,
  flexDirection: `column`,
  width: `100%`,
  maxWidth: `60%`,
  length: `100%`,
});

export const ContainerForm = styled(`form`, {
  display: `flex`,
  flexDirection: `column`,
  length: `100%`,
});

export const MessageError = styled(`span`, {
  transition: `0.2s ease-in-out`,
  marginBottom: `5px`,
  color: theme.colors.red,
  fontSize: `1em`,
  length: `100%`,
});

export const Box = styled(`div`, {
  background: `#fff`,
  borderRadius: `0.6em`,
  boxShadow: `0 0 1rem 0 rgba(136, 152, 170, 0.15)`,
  height: `auto`,
  padding: `2rem 1rem`,

  "@media (max-width: 1200px)": {
    width: `100%`,
    marginRight: 0,
    marginBottom: `1.5em`,
  },
  length: `100%`,
});
