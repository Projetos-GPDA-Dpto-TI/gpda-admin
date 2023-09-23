import { blackA } from "@radix-ui/colors";
import { Root, Thumb } from "@radix-ui/react-switch";
import { styled } from "@stitches/react";

export const Switch = styled(Root, {
  all: `unset`,
  backgroundColor: `#000`,
  borderRadius: `9999px`,
  position: `relative`,
  boxShadow: `0 2px 10px ${blackA.blackA7}`,
  WebkitTapHighlightColor: `rgba(0, 0, 0, 0)`,
  variants: {
    size: {
      sm: {
        width: 35,
        height: 20,
      },
      md: {
        width: 42,
        height: 25,
      },
    },
    variant: {
      primary: {
        '&[data-state="checked"]': { backgroundColor: `#444c56` },
      },
      secondary: {
        '&[data-state="checked"]': { backgroundColor: `#178FFF` },
      },
      danger: {
        '&[data-state="checked"]': { backgroundColor: `#FBC72B` },
      },
    },
  },
});

export const SwitchThumb = styled(Thumb, {
  display: `block`,
  backgroundColor: `white`,
  borderRadius: `9999px`,
  boxShadow: `0 2px 2px ${blackA.blackA7}`,
  transition: `transform 100ms`,
  willChange: `transform`,

  variants: {
    size: {
      sm: {
        width: 15,
        height: 15,
        transform: `translateX(3px)`,
        '&[data-state="checked"]': {
          transform: `translateX(17px)`,
        },
      },
      md: {
        width: 21,
        height: 21,
        transform: `translateX(2px)`,
        '&[data-state="checked"]': {
          transform: `translateX(19px)`,
        },
      },
    },
  },
});
