import { green, red } from "@radix-ui/colors";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { styled, keyframes } from "@stitches/react";

const VIEWPORT_PADDING = 25;

const hide = keyframes({
  "0%": { opacity: 1 },
  "100%": { opacity: 0 },
});

const slideInBottomRight = keyframes({
  from: { transform: `translateX(calc(100% + ${VIEWPORT_PADDING}px))` },
  to: { transform: `translateX(0)` },
});
const swipeOutBottomRight = keyframes({
  from: { transform: `translateX(var(--radix-toast-swipe-end-x))` },
  to: { transform: `translateX(calc(100% + ${VIEWPORT_PADDING}px))` },
});
const slideInBottomLeft = keyframes({
  from: { transform: `translateX(calc(-100% - ${VIEWPORT_PADDING}px))` },
  to: { transform: `translateX(0)` },
});
const swipeOutBottomLeft = keyframes({
  from: { transform: `translateX(var(--radix-toast-swipe-end-x))` },
  to: { transform: `translateX(calc(-100% - ${VIEWPORT_PADDING}px))` },
});
const slideInTopRight = keyframes({
  from: { transform: `translateX(calc(100% + ${VIEWPORT_PADDING}px))` },
  to: { transform: `translateX(0)` },
});
const swipeOutTopRight = keyframes({
  from: { transform: `translateX(var(--radix-toast-swipe-end-x))` },
  to: { transform: `translateX(calc(100% + ${VIEWPORT_PADDING}px))` },
});
const slideInTopCenter = keyframes({
  from: { transform: `translateY(calc(-100% - ${VIEWPORT_PADDING}px))` },
  to: { transform: `translateY(0)` },
});
const swipeOutTopCenter = keyframes({
  from: { transform: `translateY(var(--radix-toast-swipe-end-y))` },
  to: { transform: `translateY(calc(-100% - ${VIEWPORT_PADDING}px))` },
});

const StyledViewport = styled(ToastPrimitive.Viewport, {
  position: `fixed`,
  bottom: 0,
  right: 0,
  display: `flex`,
  flexDirection: `column`,
  padding: VIEWPORT_PADDING,
  gap: 10,
  width: 390,
  maxWidth: `100vw`,
  margin: 0,
  listStyle: `none`,
  zIndex: 2147483647,
  outline: `none`,
  length: 0,

  variants: {
    positions: {
      topCenter: {
        top: 0,
        transform: `translateX(-50%)`,
        left: `50%`,
      },
      topRight: {
        top: 0,
        right: 0,
      },
      bottomRight: {
        bottom: 0,
        right: 0,
      },
      bottomLeft: {
        bottom: 0,
        left: 0,
      },
    },
  },
});

export const StyledToast = styled(ToastPrimitive.Root, {
  borderRadius: 6,
  backgroundColor: `white`,

  boxShadow: `hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px`,
  padding: 15,
  display: `grid`,
  gridTemplateAreas: `"title action" "description action"`,
  gridTemplateColumns: `auto max-content`,
  columnGap: 15,
  alignItems: `center`,

  variants: {
    bgColor: {
      error: {
        "&:focus": { boxShadow: `0 0 0 2px ${red.red8}` },
      },
      success: {
        "&:focus": { boxShadow: `0 0 0 2px ${green.green8}` },
      },
    },
    positions: {
      topCenter: {
        "@media (prefers-reduced-motion: no-preference)": {
          '&[data-state="open"]': {
            animation: `${slideInTopCenter} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
          },
          '&[data-state="closed"]': {
            animation: `${hide} 100ms ease-in forwards`,
          },
          '&[data-swipe="move"]': {
            transform: `translateY(var(--radix-toast-swipe-move-y))`,
          },
          '&[data-swipe="cancel"]': {
            transform: `translateX(0)`,
            transition: `transform 200ms ease-out`,
          },
          '&[data-swipe="end"]': {
            animation: `${swipeOutTopCenter} 100ms ease-out forwards`,
          },
        },
      },
      topRight: {
        "@media (prefers-reduced-motion: no-preference)": {
          '&[data-state="open"]': {
            animation: `${slideInTopRight} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
          },
          '&[data-state="closed"]': {
            animation: `${hide} 100ms ease-in forwards`,
          },
          '&[data-swipe="move"]': {
            transform: `translateX(var(--radix-toast-swipe-move-x))`,
          },
          '&[data-swipe="cancel"]': {
            transform: `translateX(0)`,
            transition: `transform 200ms ease-out`,
          },
          '&[data-swipe="end"]': {
            animation: `${swipeOutTopRight} 100ms ease-out forwards`,
          },
        },
      },
      bottomRight: {
        "@media (prefers-reduced-motion: no-preference)": {
          '&[data-state="open"]': {
            animation: `${slideInBottomRight} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
          },
          '&[data-state="closed"]': {
            animation: `${hide} 100ms ease-in forwards`,
          },
          '&[data-swipe="move"]': {
            transform: `translateX(var(--radix-toast-swipe-move-x))`,
          },
          '&[data-swipe="cancel"]': {
            transform: `translateX(0)`,
            transition: `transform 200ms ease-out`,
          },
          '&[data-swipe="end"]': {
            animation: `${swipeOutBottomRight} 100ms ease-out forwards`,
          },
        },
      },
      bottomLeft: {
        "@media (prefers-reduced-motion: no-preference)": {
          '&[data-state="open"]': {
            animation: `${slideInBottomLeft} 150ms cubic-bezier(0.16, 1, 0.3, 1)`,
          },
          '&[data-state="closed"]': {
            animation: `${hide} 100ms ease-in forwards`,
          },
          '&[data-swipe="move"]': {
            transform: `translateX(var(--radix-toast-swipe-move-x))`,
          },
          '&[data-swipe="cancel"]': {
            transform: `translateX(0)`,
            transition: `transform 200ms ease-out`,
          },
          '&[data-swipe="end"]': {
            animation: `${swipeOutBottomLeft} 100ms ease-out forwards`,
          },
        },
      },
    },
  },

  length: 0,
});

const StyledTitle = styled(ToastPrimitive.Title, {
  gridArea: `title`,
  textTransform: `capitalize`,
  fontWeight: 500,
  fontSize: 15,
  length: 0,
});

const StyledDescription = styled(ToastPrimitive.Description, {
  gridArea: `description`,
  backgroundColor: `white`,
  margin: 0,
  fontSize: 13,
  lineHeight: 1.3,
  length: 0,
});

const StyledAction = styled(ToastPrimitive.Action, {
  gridArea: `action`,
  length: 0,
});

// Exports
export const ToastProvider = ToastPrimitive.Provider;
export const ToastViewport = StyledViewport;
export const ToastTitle = StyledTitle;
export const ToastDescription = StyledDescription;
export const ToastAction = StyledAction;
export const ToastClose = ToastPrimitive.Close;

export const Button = styled(`button`, {
  all: `unset`,
  display: `inline-flex`,
  alignItems: `center`,
  justifyContent: `center`,
  borderRadius: 4,
  padding: `0 15px`,
  fontSize: 15,
  lineHeight: 1,
  fontWeight: 500,
  height: 35,

  variants: {
    size: {
      small: {
        fontSize: 12,
        padding: `0 10px`,
        lineHeight: `25px`,
        height: 25,
      },
    },
    variant: {
      error: {
        color: red.red11,
        boxShadow: `0 0 0 1px ${red.red7}`,
        "&:hover": { boxShadow: `inset 0 0 0 1px ${red.red8}` },
        "&:focus": { boxShadow: `0 0 0 2px ${red.red8}` },
      },
      success: {
        color: green.green11,
        boxShadow: `inset 0 0 0 1px ${green.green7}`,
        "&:hover": { boxShadow: `inset 0 0 0 1px ${green.green8}` },
        "&:focus": { boxShadow: `0 0 0 2px ${green.green8}` },
      },
    },
  },
  length: 0,
});
