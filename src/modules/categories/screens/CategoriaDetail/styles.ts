import { styled } from "@stitches/react";
import { theme } from "@global-libs/theme";

export const ContainerForm = styled(`form`, {
  display: `flex`,
  flexDirection: `column`,
  width: `100%`,
  maxWidth: `60%`,
  length: `100%`,
});

export const MessageError = styled(`span`, {
  transition: `0.2s ease-in-out`,
  marginBottom: `5px`,
  color: theme.colors.red,
  fontSize: `1em`,
  length: `100%`,
});
