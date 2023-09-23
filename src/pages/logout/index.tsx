import { useEffect } from "react";
import { LayoutPage } from "next";
import { useRouter } from "next/router";
import { useQueryClient } from "react-query";
import Auth from "@global-layouts/Auth";
import { removeCookie, CookieKey } from "@global-utils/cookies";

import { ROUTES } from "@configs/routes";

const Logout: LayoutPage = () => {
  const { replace } = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    removeCookie(CookieKey.JwtAuthToken);
    removeCookie(CookieKey.UserId);
    queryClient.clear();

    replace(ROUTES.PUBLIC.SIGNIN());
  }, [queryClient, replace]);

  return null;
};

Logout.Layout = Auth;

export default Logout;
