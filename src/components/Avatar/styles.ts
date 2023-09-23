import { blackA } from "@radix-ui/colors";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { styled } from "@stitches/react";

const StyledAvatar = styled(AvatarPrimitive.Root, {
  display: `inline-flex`,
  alignItems: `center`,
  justifyContent: `center`,
  verticalAlign: `middle`,
  overflow: `hidden`,
  userSelect: `none`,
  borderRadius: `100%`,
  backgroundColor: blackA.blackA3,

  variants: {
    size: {
      lg: { width: 42, height: 42 },
      md: { width: 32, height: 32 },
    },
  },
});

const StyledImage = styled(AvatarPrimitive.Image, {
  width: `100%`,
  height: `100%`,
  objectFit: `cover`,
  borderRadius: `inherit`,
});

const StyledFallback = styled(AvatarPrimitive.Fallback, {
  width: `100%`,
  height: `100%`,
  display: `flex`,
  alignItems: `center`,
  justifyContent: `center`,
  backgroundColor: `#1C2128`,
  textTransform: `uppercase`,
  color: `white`,
  fontSize: 15,
  lineHeight: 1,
  fontWeight: 500,
});

// Exports
export const Avatar = StyledAvatar;
export const AvatarImage = StyledImage;
export const AvatarFallback = StyledFallback;

// Your app...
export const Flex = styled(`div`, { display: `flex` });
