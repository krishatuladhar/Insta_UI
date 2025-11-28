import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import LogoImage from "../assets/logo.png";
import z from "zod";
import TextInput from "../components/TextInput";
import ButtonInput from "../components/ButtonInput";
import type { loginSchema } from "../validations/formValidation";
import { FormMessage } from "../components/FormMessage";
import { Link } from "react-router-dom";

type LoginInput = z.infer<typeof loginSchema>;
const Login = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginInput>();

  const onSubmit: SubmitHandler<LoginInput> = () => {
    console.log("data");
  };
  return (
    <div className="m-2 p-3 flex flex-col justify-center items-center min-h-screen">
      <div className="p-7 flex flex-col justify-center items-center gap-2">
        <img src={LogoImage} alt="Logo Image" />
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-7 w-sm items-center "
      >
        <Controller
          name="phone"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="tel"
                  placeholder="Mobile Number"
                  variants={{
                    width: "sm",
                    color: errors.phone ? "error" : "primary",
                  }}
                  {...field}
                />
                <FormMessage message={errors.phone?.message} variant="error" />
              </>
            );
          }}
        />
        <Controller
          name="password"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="password"
                  placeholder="Password"
                  variants={{
                    width: "sm",
                    color: errors.password ? "error" : "primary",
                  }}
                  {...field}
                />
                <FormMessage
                  message={errors.password?.message}
                  variant="error"
                />
              </>
            );
          }}
        />
        <ButtonInput
          text="Login"
          variants={{ color: "primary", size: "sm" }}
          className=" bg-[#7EE7F1] p-3 mt-5 text-white w-sm text-center"
        />
      </form>

      <Link
        to="/forgot-password"
        className="font-bold flex justify-center items-center mt-5 w-sm"
      >
        Forgot Password?
      </Link>

      <div className="flex justify-center items-center gap-2 mt-3">
        <span>Dont have an account?</span>
        <Link to="/register" className="text-[#4DB7FE]">
          Register
        </Link>
      </div>
    </div>
  );
};

export default Login;
