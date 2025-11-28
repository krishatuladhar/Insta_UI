import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { MdOutlineLockReset } from "react-icons/md";
import z from "zod";
import { ResetPasswordSchema } from "../validations/formValidation";
import TextInput from "../components/TextInput";
import { Link } from "react-router-dom";
import ButtonInput from "../components/ButtonInput";
import { FormMessage } from "../components/FormMessage";

type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
const ResetPassword = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordInput>();

  const onSubmit: SubmitHandler<ResetPasswordInput> = () => {
    console.log("data");
  };
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-5 gap-3">
      <MdOutlineLockReset size={150} />
      <h2 className="text-2xl text-gray-600 p-2">Trouble Logging in?</h2>
      <p className="w-[90%] text-[1rem] text-gray-800">
        Enter your email, phone or username and we'll send you a link to get
        back to your account
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="p-3 ">
        <Controller
          name="email"
          control={control}
          render={({ field }) => {
            return (
              <>
                <TextInput
                  type="email"
                  placeholder="Email Address"
                  variants={{
                    width: "sm",
                    color: errors.email ? "error" : "primary",
                  }}
                  {...field}
                />
                <FormMessage message={errors.email?.message} variant="error" />
              </>
            );
          }}
        />
        <ButtonInput
          text="Send Login Link"
          variants={{ color: "primary", size: "sm" }}
          className=" bg-[#7EE7F1] p-3 mt-5 text-white w-sm text-center"
        />
      </form>
      <span>OR</span>
      <Link
        to="/register"
        className="font-bold flex justify-center items-center mt-5 w-sm"
      >
        Create New Account
      </Link>
      <Link></Link>
    </div>
  );
};

export default ResetPassword;
