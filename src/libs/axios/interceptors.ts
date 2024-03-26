import {
  AxiosResponse,
  AxiosError,
  AxiosRequestConfig,
  AxiosInstance,
} from "axios";
import { CookieKey, readCookie, removeCookie } from "@global-utils/cookies";
import { ROUTES } from "@configs/routes";

const onResponse = (response: AxiosResponse) => response;
const onResponseError = (error: AxiosError): Promise<AxiosError> => {
  if ([401].includes(error.response?.status ?? 0)) {
    removeCookie(CookieKey.JwtAuthToken);
    window.location.href = ROUTES.PUBLIC.SIGNIN();
  }

  return Promise.reject(error);
};

const onRequest = async (config: AxiosRequestConfig) => {
  const token = readCookie(CookieKey.JwtAuthToken, document.cookie);
  const { headers } = config;

  if (!headers) {
    return config;
  }

  headers[`X-GPDA`] = `Admin`;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return { ...config, headers };
};

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  return Promise.reject(error);
};

export const setupInterceptors = (axiosInstance: AxiosInstance) => {
  axiosInstance.interceptors.response.use(onResponse, onResponseError);
  axiosInstance.interceptors.request.use(onRequest, onRequestError);
};
