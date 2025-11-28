import { type ButtonHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const button = tv({
  base: "p-3 text-center",
  variants: {
    color: {
      primary: "bg-[#7EE7F1]",
      secondary: "bg-[pink]",
    },
    size: {
      sm: "text-sm",
      md: "text-md",
      lg: "text-lg",
    },
  },
});

type ButtonVariants = VariantProps<typeof button>;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variants: ButtonVariants;
  text: string;
}

const ButtonInput = ({ text, variants, ...props }: ButtonProps) => {
  return (
    <button className={button(variants)} {...props}>
      {text}
    </button>
  );
};

export default ButtonInput;
