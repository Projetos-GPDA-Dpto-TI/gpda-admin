import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { setCookie, CookieKey } from "@global-utils/cookies";
import { useSignin } from "@services/auth";
import { ROUTES } from "@configs/routes";
import { ButtonSubmit, LoginDiv } from "./styles";

const ResetPassword = () => {
  const { replace } = useRouter();

  type FormData = {
    email: string;
  };

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>();

  const { isLoading } = useSignin({
    onSuccess: async ({ token, results }) => {
      setCookie(CookieKey.JwtAuthToken, token);
      setCookie(CookieKey.UserId, results.id.toString());
      replace(ROUTES.PRIVATE.ROOT());
    },
    onError: () => {
      setError(`email`, {});
    },
  });

  const [type, setType] = useState<"resetScene" | "resetedScene">(`resetScene`);

  const onSubmit = async ({ email }: FormData) => {
    console.log(email);
    setType(`resetedScene`);
  };

  if (type === `resetScene`) {
    return (
      <div className="flex items-center min-h-screen bg-[#1A1F24]">
        <LoginDiv>
          <div className="w-full">
            <h2 className="self-start text-4xl mb-7">Reset your password.</h2>
            <form
              className="flex flex-col items-center justify-center min-w-full"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="flex flex-col min-w-full mb-3 min-h-[104px]">
                <label className="self-start mb-1" htmlFor="email">
                  E-mail
                </label>

                <input
                  className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
                  id="email"
                  type="email"
                  name="email"
                  {...register(`email`, {
                    required: `Inform your email.`,
                  })}
                />
                <div className="flex flex-row-reverse justify-between min-w-full mt-1 text-base text-danger">
                  <Link href={`/login`} passHref>
                    <a className="text-[#3687f0]">Return to Login</a>
                  </Link>
                  {errors.email?.type === `required` && errors.email?.message}
                </div>
              </div>
              <ButtonSubmit disabled={isLoading}>
                {isLoading ? `Sending...` : `Send new password`}
              </ButtonSubmit>
            </form>
          </div>
        </LoginDiv>
      </div>
    );
  }

  return (
    <div className="flex items-center min-h-screen bg-[#1c2128]">
      <LoginDiv>
        <div className="flex flex-col items-center w-full">
          <h2 className="items-center mb-6 text-2xl">
            ✅ New password sent to your email.
          </h2>
          <ButtonSubmit>
            <Link href={`/login`} passHref>
              <a className="text-[#ffffff] self-end">Return to Login</a>
            </Link>
          </ButtonSubmit>
        </div>
      </LoginDiv>
    </div>
  );
};

export default ResetPassword;
