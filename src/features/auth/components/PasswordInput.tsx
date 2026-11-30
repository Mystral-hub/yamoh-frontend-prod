import type { ComponentProps } from "react";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">;

export default function PasswordInput(props: PasswordInputProps) {
  return (
    <input
      {...props}
      type="password"
      autoComplete={props.autoComplete ?? "current-password"}
    />
  );
}
