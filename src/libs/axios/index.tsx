import axios from "axios";
import { BASE_URL } from "@configs/environment";
import { setupInterceptors } from "./interceptors";

export const apiV1 = axios.create({
  baseURL: BASE_URL,
});

export const apiBinance = axios.create({
  baseURL: `https://api.binance.com/api/v3`,
});

export const api = axios;

setupInterceptors(apiV1);
