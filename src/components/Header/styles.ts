import { styled } from "@stitches/react";
import { ChevronDown } from "@styled-icons/bootstrap";
import { CheckCircle } from "@styled-icons/heroicons-solid";
import { theme } from "@global-libs/theme";

export const GreenCheckCircle = styled(CheckCircle, {
  color: `#4ade80`,
});

export const Box = styled(`div`, {});

export const IconButton = styled(`button`, {
  all: `unset`,
  fontFamily: `inherit`,
  borderRadius: `6px`,
  display: `inline-flex`,
  alignItems: `center`,
  justifyContent: `center`,
  color: `white`,
  cursor: `pointer`,
  outline: `none`,
});

export const Container = styled(`div`, {
  backgroundColor: theme.background.primary,
  borderBottom: `1px solid ${theme.border.primary}`,
  outline: `none`,
  height: `80px`,
});

export const DownAnimeted = styled(ChevronDown, {
  "[data-state=open] &": { transform: `rotate(180deg)` },
  "@media (prefers-reduced-motion: no-preference)": {
    transition: `transform 250ms ease`,
  },
});
