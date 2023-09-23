import { styled } from "@stitches/react";

export const DropDownContainer = styled(`div`, {
  width: `200px`,
  position: `relative`,
});

export const DropDownHeader = styled(`div`, {
  fontWeight: `500`,
  fontSize: `1rem`,
  borderRadius: `6px`,
  color: `#fff`,
  cursor: `pointer`,
});

export const DropDownList = styled(`ul`, {
  width: `200px`,
  bottom: `-140px`,
  position: `absolute`,
  zIndex: 2,
  padding: 0,
  margin: 0,
  backgroundColor: `#2d333b`,
  border: `1px solid #444c56`,
  borderRadius: `6px`,
  boxSizing: `border-box`,
  color: `#fff`,
  fontSize: `1rem`,
  fontWeight: `400`,
  cursor: `pointer`,

  boxShadow: `0px 1px 1px 2px #1b1b1b, 0px 5px 5px 2px #1b1b1b`,

  "&:first-child": {
    paddingTop: `0.2em`,
  },
  "&:last-child": {
    paddingBottom: `0.2em`,
  },
});

export const ListItem = styled(`li`, {
  padding: `6px 0`,
});
