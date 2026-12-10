import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./PasswordInput.css";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">;

export default function PasswordInput(props: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span className="password-input-wrapper">
      <input
        {...props}
        type={isVisible ? "text" : "password"}
        autoComplete={props.autoComplete ?? "current-password"}
      />
      <button
        className="password-visibility-toggle"
        type="button"
        aria-label={isVisible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        aria-pressed={isVisible}
        onClick={() => setIsVisible((visible) => !visible)}
        onMouseDown={(event) => event.preventDefault()}
      >
        {isVisible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </span>
  );
}
