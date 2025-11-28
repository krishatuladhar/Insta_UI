import type { InputHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const textinput = tv({
  base: "border-b outline-none",
  variants: {
    color: {
      primary: "focus:border-blue-500",
      error: "border-red-300 focus:border-red-500",
    },
    width: {
      sm: "w-sm",
      md: "w-md",
      lg: "w-lg",
    },
  },
  defaultVariants: {
    color: "primary",
  },
});
type InputVariants = VariantProps<typeof textinput>;

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  variants: InputVariants;
}

const TextInput = ({
  type,
  placeholder,
  variants,
  ...props
}: TextInputProps) => {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        className={textinput(variants)}
        {...props}
      />
    </div>
  );
};

export default TextInput;
