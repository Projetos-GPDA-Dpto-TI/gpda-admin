import { AxiosError } from "axios";
import { UseMutationOptions, useMutation } from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { RawResponse } from "@entities/Response";

export const useUploadImage = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation<any, AxiosError, any>((data) => {
    console.log(data);
    return apiV1
      .post<RawResponse<any>>(`/admin/upload`, data, {
        headers: {
          "Content-Type": `multipart/form-data`,
        },
      })
      .then(parseResponseData);
  }, options);
};
