import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import LogoImage from "../assets/logo.png";
import z from "zod";
import TextInput from "../components/TextInput";
import ButtonInput from "../components/ButtonInput";
import type { registerSchema } from "../validations/formValidation";
import { FormMessage } from "../components/FormMessage";
import { Link } from "react-router-dom";
type RegisterInput = z.infer<typeof registerSchema>;
const Register = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterInput>();

  const onSubmit: SubmitHandler<RegisterInput> = () => {
    console.log("data");
  };
  return (
    <div className="p-7 flex flex-col justify-center items-center gap-2 h-screen">
      <img src={LogoImage} alt="Logo Image" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-7 w-sm"
      >
        <Controller
          name="phone"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="tel"
                  variants={{
                    width: "sm",
                    color: errors.phone ? "error" : "primary",
                  }}
                  placeholder="Mobile Number"
                  {...field}
                />
                <FormMessage message={errors.phone?.message} variant="error" />
              </>
            );
          }}
        />
        <Controller
          name="fullname"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="text"
                  variants={{
                    width: "sm",
                    color: errors.fullname ? "error" : "primary",
                  }}
                  placeholder="Full name"
                  {...field}
                />
                <FormMessage
                  message={errors.fullname?.message}
                  variant="error"
                />
              </>
            );
          }}
        />
        <Controller
          name="username"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="text"
                  variants={{
                    width: "sm",
                    color: errors.username ? "error" : "primary",
                  }}
                  placeholder="Username"
                  {...field}
                />
                <FormMessage
                  message={errors.username?.message}
                  variant="error"
                />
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
                  variants={{
                    width: "sm",
                    color: errors.password ? "error" : "primary",
                  }}
                  placeholder="Password"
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
          type="submit"
          text="Sign Up"
          variants={{ color: "primary", size: "sm" }}
        />
      </form>

      <p className="p-5 w-sm text-gray-400">
        By signing up, you agree to our Terms, Data Policy and Cookies Policy
      </p>
      <div className="flex justify-center items-center gap-2">
        <span>Have an Account?</span>
        <Link to="/login" className="text-[#4DB7FE]">
          Log in
        </Link>
      </div>
    </div>
  );
};

export default Register;
