import { useState } from "react";
import { Delete } from "lucide-react";

interface PasswordInputProps {
  onSubmit: (password: string) => void;
  onInput?: () => void;
  isLoading?: boolean;
}

export default function PasswordInput({ onSubmit, onInput, isLoading = false }: PasswordInputProps) {
  const [password, setPassword] = useState("");

  const handleNumberClick = (num: string) => {
    onInput?.();
    if (password.length < 6) setPassword(password + num);
  };

  const handleBackspace = () => {
    onInput?.();
    setPassword(password.slice(0, -1));
  };

  const handleClear = () => {
    onInput?.();
    setPassword("");
  };

  const handleSubmit = () => {
    if (password.length > 0) {
      onSubmit(password);
      setPassword("");
    }
  };

  return (
    <div className="w-full">
      {/* Dot progress indicators */}
      <div className="pwd-progress">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`pwd-dot ${i < password.length ? "filled" : ""}`} />
        ))}
      </div>

      {/* Display */}
      <div className="pwd-display">
        {password.length > 0 ? (
          <span className="pwd-dots">{"●".repeat(password.length)}</span>
        ) : (
          <span className="pwd-placeholder">AGUARDANDO ENTRADA</span>
        )}
      </div>

      {/* 1–9 */}
      <div className="keypad-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            className="key-btn"
            onClick={() => handleNumberClick(num.toString())}
            disabled={isLoading || password.length >= 6}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Bottom row */}
      <div className="keypad-grid">
        <button
          className="key-btn"
          onClick={() => handleNumberClick("0")}
          disabled={isLoading || password.length >= 6}
        >
          0
        </button>
        <button
          className="key-btn action"
          onClick={handleBackspace}
          disabled={isLoading || password.length === 0}
        >
          <Delete style={{ width: 18, height: 18, margin: "0 auto" }} />
        </button>
        <button
          className="key-btn action"
          onClick={handleClear}
          disabled={isLoading || password.length === 0}
        >
          CLR
        </button>
      </div>

      {/* Submit */}
      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={isLoading || password.length === 0}
      >
        {isLoading ? "PROCESSANDO..." : "CONFIRMAR ACESSO"}
      </button>
    </div>
  );
}