import { mauve } from "@radix-ui/colors";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { styled, keyframes } from "@stitches/react";

const scaleIn = keyframes({
  from: { transform: `rotateX(-30deg) scale(0.9)`, opacity: 0 },
  to: { transform: `rotateX(0deg) scale(1)`, opacity: 1 },
});

const scaleOut = keyframes({
  from: { transform: `rotateX(0deg) scale(1)`, opacity: 1 },
  to: { transform: `rotateX(-10deg) scale(0.95)`, opacity: 0 },
});

export const DropdownMenu = DropdownMenuPrimitive.Root;

export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export const DropdownMenuContent = styled(DropdownMenuPrimitive.Content, {
  minWidth: 220,
  maxWidth: 400,
  backgroundColor: `#2d333b`,
  borderRadius: 6,
  border: `1px solid #444c56`,
  padding: 5,
  boxShadow: `0px 2px 3px 2px #242424`,
  "@media (prefers-reduced-motion: no-preference)": {
    transition: `width, height, 300ms ease`,
    '&[data-state="open"]': { animation: `${scaleIn} 200ms ease` },
    '&[data-state="closed"]': { animation: `${scaleOut} 200ms ease` },
  },
  "&:focus-visible": {
    outline: `none`,
  },
});

export const DropdownMenuItem = styled(DropdownMenuPrimitive.Item, {
  all: `unset`,
  fontSize: 16,
  lineHeight: 1,
  minHeight: `40px`,
  color: `#adbac7`,
  borderRadius: 3,
  display: `flex`,
  alignItems: `center`,
  position: `relative`,
  userSelect: `none`,
  cursor: `pointer`,

  "&[data-disabled]": {
    color: mauve.mauve8,
    pointerEvents: `none`,
  },

  "&:focus": {
    backgroundColor: `#4b5563`,
  },
});

export const DropdownMenuSeparator = styled(DropdownMenuPrimitive.Separator, {
  height: 1,
  backgroundColor: `#444c56`,
});
