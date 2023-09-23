import { styled } from "@stitches/react";
import { Pane, Label, Checkbox } from "evergreen-ui";
import { theme } from "@global-libs/theme";

export const Container = styled(Pane, {
  minHeight: `300px`,
  background: `#fff`,
  borderRadius: `0.4em`,
  boxShadow: theme.boxShadow.primary,
  height: `auto`,
  padding: `2rem`,
  length: `100%`,

  "& li:last-child": {
    borderBottom: `none !important`,
  },

  "@media (max-width: 1280px)": {
    width: `100%`,
    marginRight: 0,
    marginBottom: `1.5em`,
  },

  "@media (max-width: 440px)": {
    padding: `1rem`,
  },
});

export const BoxAddToList = styled(Pane, {
  width: `35px`,
  height: `35px`,
  display: `flex`,
  alignItems: `center`,
  justifyContent: `center`,
  transition: `0.3s ease-in-out`,
  cursor: `pointer`,
  borderRadius: `5rem`,
  length: `100%`,

  "&:hover": {
    backgroundColor: `#e0e3e5`,
  },
});

//LIST

export const BoxList = styled(Pane, {
  border: `1px solid #e5e7eb`,
  length: `100%`,
});

export const ListGroup = styled(`ul`, {
  margin: 0,
  padding: 0,
  liststyle: `none`,
  length: `100%`,
});

//TITLE

export const TitleGroup = styled(`div`, {
  backgroundColor: `#f9fafb`,
  padding: `1rem`,
  length: `100%`,

  "& span": {
    fontSize: `1.25rem`,
    fontWeight: 600,
    color: theme.colors.primary,
  },

  display: `flex`,
  alignItems: `center`,
  justifyContent: `space-between`,

  "@media (max-width: 440px)": {
    "& span": {
      maxWidth: `220px`,
      fontSize: `0.8rem`,
    },
  },
});

//ITEM

export const ListItem = styled(`li`, {
  height: `60px`,
  display: `flex`,
  alignItems: `center`,
  justifyContent: `space-between`,
  borderBottom: ` 1px solid #e5e7eb`,
  padding: `0 1rem`,
  length: `100%`,

  "&: span": {
    color: theme.colors.subtitle,
    fontSize: `1rem`,
  },

  "@media (max-width: 440px)": {
    "& span": {
      fontSize: `0.9rem`,
    },
  },
});

export const BoxNameItem = styled(Pane, {
  width: `100%`,
  display: `flex`,
  alignItems: `center`,
  length: `100%`,
  "& svg": {
    marginRight: `0.5rem`,
  },
  "@media (max-width: 440px)": {
    height: `100%`,
    padding: ` 0.4rem 0`,
    "& svg": {
      display: `none`,
    },
  },
});

export const BoxActions = styled(Pane, {
  display: `flex`,
  alignItems: `center`,
  length: `100%`,
});

export const CustomLabel = styled(Label, {
  color: theme.colors.title,
  fontSize: `1rem`,
  fontWeight: 600,
  marginTop: `20px`,
  length: `100%`,
});

export const MessageError = styled(Pane, {
  display: `flex`,
  alignItems: `center`,
  "& span": {
    transition: `0.2s ease-in-out`,
    color: theme.colors.red,
    fontSize: `12px`,
  },
});

export const CustomCheckbox = styled(Checkbox, {
  "& span": {
    fontSize: `0.9rem`,
    color: theme.colors.subtitle,
  },
  length: `100%`,
});
