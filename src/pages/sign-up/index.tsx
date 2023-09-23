import { LayoutPage, GetServerSideProps } from "next";
import Head from "next/head";
import Auth from "@global-layouts/Auth";
import { readCookie, CookieKey } from "@global-utils/cookies";
import { ROUTES } from "@configs/routes";
import SignUpScreen from "@user/screens/SignUp";

const SignUp: LayoutPage = () => {
  return (
    <>
      <Head>
        <title>Sign Up | GPDA</title>
      </Head>
      <SignUpScreen />
    </>
  );
};

SignUp.Layout = Auth;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const serverCookies = context.req.headers.cookie ?? ``;
  const token = readCookie(CookieKey.JwtAuthToken, serverCookies);

  if (token && token.length > 0) {
    return {
      redirect: {
        destination: ROUTES.PRIVATE.ROOT(),
        permanent: false,
      },
    };
  }

  return { props: {} };
};

export default SignUp;
