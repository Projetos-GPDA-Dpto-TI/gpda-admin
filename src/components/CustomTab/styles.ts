import { styled } from "@stitches/react";
import { Tablist, Tab } from "evergreen-ui";
import { theme } from "@global-libs/theme";

export const NewTabList = styled(Tablist, {
  display: `flex`,
  outline: `none`,
  marginTop: `1rem`,
  "& span[aria-selected=true]": {
    backgroundColor: theme.colors.secondary,
    color: theme.colors.white,
    borderBottom: `2px solid ${theme.colors.gold}`,
  },
  "& span": {
    padding: `20px 10px`,
    borderRadius: `6px 6px 0 0`,
  },

  "@media (max-width: 440px)": {
    flexWrap: `wrap`,
    justifyContent: `flex-start`,
  },
  length: `100%`,
});

export const NewTab = styled(Tab, {
  fontSize: `1rem`,
  borderbottom: `2px solid #eee`,
  height: `100%`,
  backgroundColor: `#2d333b`,
  cursor: `pointer`,
  transition: `0.3s`,
  color: `#E4EBEE !important`,
  margin: 0,

  "&:focus": {
    boxShadow: `none !important`,
  },

  "&:hover": {
    backgroundColor: `#0B0E11 !important`,
  },

  length: `100%`,
});
