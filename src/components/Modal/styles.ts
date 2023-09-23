import { blackA } from "@radix-ui/colors";
import * as Dialog from "@radix-ui/react-dialog";
import { styled, keyframes } from "@stitches/react";

const overlayShow = keyframes({
  "0%": { opacity: 0 },
  "100%": { opacity: 1 },
});

const contentShow = keyframes({
  "0%": { opacity: 0, transform: `translate(-50%, -48%) scale(.96)` },
  "100%": { opacity: 1, transform: `translate(-50%, -50%) scale(1)` },
});

export const StyledOverlay = styled(Dialog.Overlay, {
  backgroundColor: blackA.blackA9,
  position: `fixed`,
  inset: 0,
  "@media (prefers-reduced-motion: no-preference)": {
    animation: `${overlayShow} 150ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,
  },
});

export const StyledContent = styled(Dialog.Content, {
  backgroundColor: `#1A1F24`,
  borderRadius: 6,
  boxShadow: `hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px`,
  position: `fixed`,
  top: `50%`,
  left: `50%`,
  transform: `translate(-50%, -50%)`,
  width: `90vw`,
  maxHeight: `85vh`,
  padding: 25,
  "@media (prefers-reduced-motion: no-preference)": {
    animation: `${contentShow} 150ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,
  },
  "&:focus": { outline: `none` },
  variants: {
    size: {
      sm: { maxWidth: `350px` },
      md: { maxWidth: `600px` },
      lg: { maxWidth: `800px` },
      xl: { maxWidth: `840px` },
    },
  },

  overflowY: `auto`,
  "&::-webkit-scrollbar": {
    width: `4px`,
  },
  "&::-webkit-scrollbar-track": {
    width: `6px`,
    background: `#555`,
  },
  "&::-webkit-scrollbar-thumb": {
    background: `#d1d5db`,
    borderRadius: `24px`,
  },
});

export const Content = styled(`div`, {});

export const StyledTitle = styled(Dialog.Title, {
  fontSize: `1.375rem`,
  fontWeight: `bold`,
  color: `#b2b5be`,
});

export const IconButton = styled(`button`, {
  all: `unset`,
  borderRadius: `5px`,
  height: 30,
  width: 30,
  color: `#adbac7`,
  cursor: `pointer`,

  display: `flex`,
  alignItems: `center`,
  justifyContent: `center`,

  "&:hover": { backgroundColor: `#2D333B` },
  "&:focus": { boxShadow: `0 0 0 2px "#2D333B"` },
});
