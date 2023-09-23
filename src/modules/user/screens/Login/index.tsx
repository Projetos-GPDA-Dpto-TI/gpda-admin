import Image from "next/image";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { setCookie, CookieKey } from "@global-utils/cookies";
import { useSignin } from "@services/auth";
import { ROUTES } from "@configs/routes";
import Spinner from "@assets/icons/spinner.svg";
import { ButtonSubmit, Container } from "./styles";
import { FormDataProps } from "./types";

const Login = () => {
  const { replace } = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormDataProps>({
    defaultValues: {
      email: `tech@gpda.com`,
      password: `techgpda@`,
    },
  });

  const { mutate, isLoading, isSuccess } = useSignin({
    onSuccess: async ({ token, results }) => {
      setCookie(CookieKey.JwtAuthToken, token);
      setCookie(CookieKey.UserId, results.id.toString());
      replace(ROUTES.PRIVATE.ROOT());
    },
    onError: () => {
      setError(`email`, {});
      setError(`password`, {});
    },
  });

  const onSubmit = async ({ email, password }: FormDataProps) => {
    mutate({
      email,
      password,
    });
  };

  return (
    <div className="flex items-center min-h-screen bg-[#1A1F24]">
      <Container>
        <h1 className="text-6xl text-white">GPDA</h1>
        <h2 className="text-4xl mt-7">Welcome back to GPDA</h2>
        <form
          className="flex flex-col items-center justify-center min-w-full mt-9"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col min-w-full mb-2 min-h-[104px]">
            <label className="self-start mb-1" htmlFor="email">
              E-mail
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#ffffff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="email"
              type="email"
              name="email"
              {...register(`email`, {
                required: `Inform your email.`,
              })}
            />
            <div className="self-start mt-1 text-base text-danger">
              {errors.email?.type === `required` && errors.email?.message}
            </div>
          </div>
          <div className="flex flex-col min-w-full mb-8 min-h-[104px]">
            <label className="self-start mb-1" htmlFor="password">
              Password
            </label>
            <input
              className="h-12 bg-[#1A1F24] text-[#fff] rounded-md border-[#444c56] border-1 pl-2 focus:outline-none focus:opacity-[0.9] hover:opacity-[0.9]"
              id="password"
              type="password"
              name="password"
              {...register(`password`, { required: `Inform your password.` })}
            />
          </div>

          <ButtonSubmit disabled={isLoading}>
            {isLoading || isSuccess ? (
              <>
                <Image
                  className="animate-spin"
                  src={Spinner}
                  alt={`Loading...`}
                  width={20}
                  height={20}
                />
                <p className="ml-3">Signing...</p>
              </>
            ) : (
              `Sign in`
            )}
          </ButtonSubmit>
        </form>
      </Container>
    </div>
  );
};

export default Login;
