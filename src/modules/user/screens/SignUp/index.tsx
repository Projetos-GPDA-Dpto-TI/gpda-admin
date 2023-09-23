import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { setCookie, CookieKey } from "@global-utils/cookies";
import { useSignin } from "@services/auth";
import { ROUTES } from "@configs/routes";
import Google from "@assets/icons/google-logo.svg";
import Spinner from "@assets/icons/spinner.svg";
import {
  AlternativeSign,
  ButtonGoogle,
  ButtonSubmit,
  LoginDiv,
} from "./styles";
import { FormData } from "./types";

const SignUp = () => {
  const { replace } = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    mode: `onSubmit`,
    defaultValues: {
      email: ``,
      username: ``,
      password: ``,
      confirmPassword: ``,
    },
  });

  const { isLoading } = useSignin({
    onSuccess: async ({ token, results }) => {
      setCookie(CookieKey.JwtAuthToken, token);
      setCookie(CookieKey.UserId, results.id.toString());
      replace(ROUTES.PRIVATE.ROOT());
    },
    onError: () => {
      setError(`email`, {});
      setError(`username`, {});
      setError(`password`, {});
      setError(`confirmPassword`, {});
    },
  });

  const onSubmit = async ({ email, username, password }: FormData) => {
    console.log(email, username, password);
  };

  return (
    <div className="flex items-center min-h-screen py-8 bg-[#1A1F24]">
      <LoginDiv>
        <h1 className="text-6xl text-white mb-7">GPDA</h1>
        <h2 className="text-4xl">Create an account</h2>
        <p className="mb-9">
          Already have an acconunt?{` `}
          <Link href="/login" passHref>
            <a className="text-[#3687f0] hover:underline">Login here.</a>
          </Link>
        </p>
        <form
          className="flex flex-col items-center justify-center min-w-full"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col min-w-full  min-h-[104px]">
            <label className="self-start mb-1" htmlFor="username">
              Username
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="username"
              type="text"
              name="username"
              {...register(`username`, { required: `Inform your username.` })}
              required
            />
            <div className="self-start mt-1 text-base text-danger">
              {errors.username?.type === `required` && errors.username?.message}
            </div>
          </div>
          <div className="flex flex-col min-w-full  min-h-[104px]">
            <label className="self-start mb-1" htmlFor="email">
              E-mail
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="email"
              type="email"
              name="email"
              {...register(`email`, { required: `Inform your email.` })}
              required
            />
            <div className="self-start mt-1 text-base text-danger">
              {errors.email?.type === `required` && errors.email?.message}
            </div>
          </div>

          <div className="flex flex-col min-w-full min-h-[104px]">
            <label className="self-start mb-1" htmlFor="password">
              Password
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="password"
              type="password"
              name="password"
              {...register(`password`, { required: `Inform your password.` })}
              required
            />
            <div className="flex justify-between min-w-full mt-1 text-base text-danger">
              {errors.password?.type === `required` && errors.password?.message}
            </div>
          </div>
          <div className="flex flex-col min-w-full min-h-[104px] mb-6">
            <label className="self-start mb-1" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              {...register(`confirmPassword`, {
                required: `Password is required`,
                validate: {
                  passwordMatch: (value) => getValues(`password`) === value,
                },
              })}
              required
            />
            <div className="min-w-full mt-1 text-base text-danger">
              {errors.confirmPassword?.type === `passwordMatch`
                ? `Password does not match`
                : null}
            </div>
          </div>

          <ButtonSubmit disabled={isLoading}>
            {isLoading && (
              <Image
                className="animate-spin"
                src={Spinner}
                alt={`Loading...`}
                width={20}
                height={20}
              />
            )}
            <p className="ml-3">Sign up</p>
          </ButtonSubmit>
        </form>
        {<AlternativeSign>or sign up with</AlternativeSign>}
        <ButtonGoogle>
          <Image src={Google} alt={`Google`} width={20} height={20} />
          Sign up with Google
        </ButtonGoogle>
      </LoginDiv>
    </div>
  );
};

export default SignUp;
