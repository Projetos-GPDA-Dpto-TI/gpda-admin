import { useMutation, UseMutationOptions, useQuery } from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { RawResponse, APIError } from "@entities/Response";
import { User } from "@entities/User";
import { keyCurrentUser } from "./keys";
import { LoginData, LoginResponse } from "./types";

export const useSignin = (
  options?: UseMutationOptions<LoginResponse, APIError, LoginData>
) => {
  const signin = async (data: LoginData) => {
    const result = await apiV1.post<RawResponse<LoginResponse>>(
      `/signin`,
      data
    );
    return parseResponseData(result);
  };

  return useMutation(signin, options);
};

export const useCurrentUser = () => {
  return useQuery(
    keyCurrentUser(),
    () => apiV1.get<RawResponse<User>>(`/api/users/me`).then(parseResponseData),
    {
      retry: false,
      staleTime: 60000,
    }
  );
};
