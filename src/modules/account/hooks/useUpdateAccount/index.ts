import { useToast } from "@global-stores/useToast";
import { queryClient } from "@global-libs/react-query";
import { APIError } from "@entities/Response";
import { keyCurrentUser } from "@services/auth/keys";
import {
  useUpdateEmail,
  useUpdatePassword,
  useUpdateUsername,
} from "@services/user";
import { useUpdateAccountProps } from "./types";

export const useUpdateAccount = ({ onCallback }: useUpdateAccountProps) => {
  const setIsToastShown = useToast((state) => state.setToast);
  const setToastInfo = useToast((state) => state.setToastInfo);

  function handleError(error: APIError, defaultMessage: string) {
    const message = error?.response?.data?.message ?? ``;
    const toastId = `update-error`;

    if (!!message) {
      setToastInfo({
        id: toastId,
        title: `error`,
        message: message,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      return;
    }

    setToastInfo({
      id: toastId,
      title: `error`,
      message: defaultMessage,
      positions: `topCenter`,
      swipeDirection: `up`,
    });
    setIsToastShown(true);
  }

  async function handleSuccess(defaulMessage: string) {
    setToastInfo({
      id: `user_exchange`,
      title: `success`,
      message: defaulMessage,
      positions: `topCenter`,
      swipeDirection: `up`,
    });
    setIsToastShown(true);
    onCallback?.();
    await queryClient.invalidateQueries(keyCurrentUser());
  }

  const { mutate: onUpdateUsername, isLoading: isUpdatingUsername } =
    useUpdateUsername({
      onError: (error) => {
        handleError(error, `Error on update your username, try again.`);
      },
      onSuccess: () => handleSuccess(`Username updated with success.`),
    });

  const { mutate: onUpdateEmail, isLoading: isUpdatingEmail } = useUpdateEmail({
    onError: (error) => {
      handleError(error, `Error on update your e-mail, try again.`);
    },
    onSuccess: () => handleSuccess(`E-mail updated with success.`),
  });

  const { mutate: onUpdatePassword, isLoading: isUpdatingPassword } =
    useUpdatePassword({
      onError: (error) => {
        handleError(error, `Error on update your password, try again.`);
      },
      onSuccess: async () => handleSuccess(`Password updated with success.`),
    });

  return {
    onUpdateUsername,
    isUpdatingUsername,
    onUpdateEmail,
    isUpdatingEmail,
    onUpdatePassword,
    isUpdatingPassword,
  };
};

export const getStrengthPassword = (password: string) => {

  const strength = {
    1: 0,
    2: 1,
    3: 2,
    4: 3,
    5: 3
  };

  const colors = {
    1: `#59595b`,
    2: `#fca5a5`,
    3: `#fcd34d`,
    4: `#8ddc9e`,
    5: `#8ddc9e`
  };

  const patterns = {
    digits: /\d/.test(password),
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    nonWords: /\W/.test(password),
  };

  let score = 0;

  for (const pattern in patterns) {
    score += patterns[pattern] === true ? 1 : 0;
  }

  if (password.length >= 6) {
    score += 1;
  }

  return {
    score,
    strength: strength[score],
    colors: colors[score],
  };

};
