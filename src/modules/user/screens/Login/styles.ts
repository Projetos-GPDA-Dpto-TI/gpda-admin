import { styled } from "@stitches/react";

export const Container = styled(`div`, {
  display: `flex`,
  background: `#22272e`,
  width: `600px`,
  minHeight: `600px`,
  margin: `0 auto`,
  flexDirection: `column`,
  border: `1px solid #444c56`,
  borderRadius: `5px`,
  padding: `40px`,
  color: `#ccc`,
});

export const ButtonSubmit = styled(`button`, {
  display: `flex`,
  alignItems: `center`,
  justifyContent: `center`,

  transition: `ease-in-out 300ms`,
  backgroundColor: `#1a73e8`,
  width: `100%`,
  height: `50px`,
  borderRadius: `6px`,
  marginBottom: `28px`,
  color: `#ffffff`,
  cursor: `pointer`,
  outline: `none`,

  "&:hover": {
    opacity: 0.9,
  },

  "&:disabled": {
    opacity: 0.5,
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

export const AlternativeSign = styled(`p`, {
  position: `relative`,
  alignSelf: `center`,
  color: `#8f8e93`,
  marginBottom: `20px`,

  "&::after": {
    content: ``,
    height: `2px`,
    width: `200px`,
    background: `#8f8e93`,
    position: `absolute`,
    top: `12px`,
    left: `+110px`,
  },

  "&::before": {
    content: ``,
    height: `2px`,
    width: `200px`,
    background: `#8f8e93`,
    position: `absolute`,
    top: `12px`,
    right: `+110px`,
  },
});
