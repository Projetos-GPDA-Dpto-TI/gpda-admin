import { styled } from "@stitches/react";

export const ButtonSubmit = styled(`button`, {
  transition: `ease-in-out 300ms`,
  backgroundColor: `#1a73e8`,
  width: `100%`,
  height: `50px`,
  borderRadius: `6px`,
  color: `#ffffff`,
  cursor: `pointer`,
  outline: `none`,

  "&:hover": {
    opacity: 0.9,
  },

  "&:disabled": {
    opacity: `0.5`,
    cursor: `initial`,
  },
});

export const ButtonGoogle = styled(`button`, {
  transition: `ease-in-out 300ms`,
  background: `#ffffff`,
  borderRadius: `5px`,
  color: `#000000`,
  width: `100%`,
  height: `50px`,
  display: `flex`,
  justifyContent: `center`,
  alignItems: `center`,
  gap: `20px`,
  fontFamily: `Roboto-Regular, sans-serif`,

  "&:hover": {
    opacity: 0.9,
  },
});

export const LoginDiv = styled(`div`, {
  display: `flex`,
  background: `#22272e`,
  minWidth: `600px`,
  minHeight: `100px`,
  margin: `0 auto`,
  flexDirection: `column`,
  alignItems: `center`,
  border: `1px solid #444c56`,
  borderRadius: `5px`,
  padding: `40px`,
  color: `#ccc`,
});
