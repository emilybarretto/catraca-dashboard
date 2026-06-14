import { useState, useRef, useEffect } from "react";
import { useFirebaseGate } from "@/hooks/useFirebaseGate";
import PasswordInput from "@/components/PasswordInput";
import StatusIndicator from "@/components/StatusIndicator";
import { AlertCircle, Lock } from "lucide-react";

export default function Home() {
  const { gateStatus, isLoading, error, sendPassword, clearPassword } = useFirebaseGate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const gateStatusRef = useRef(gateStatus.status);
  useEffect(() => {
    gateStatusRef.current = gateStatus.status;
  }, [gateStatus.status]);

  const handlePasswordSubmit = async (password: string) => {
    setIsSubmitting(true);
    setPasswordError(null);
    try {
      await sendPassword(password);

      // Verifica a cada 500ms por até 5 segundos
      const resultado = await new Promise<boolean>(resolve => {
        const inicio = Date.now();
        const intervalo = setInterval(() => {
          if (gateStatusRef.current === "aguardando_sensor") {
            clearInterval(intervalo);
            resolve(true); // senha correta
          } else if (Date.now() - inicio > 5000) {
            clearInterval(intervalo);
            resolve(false); // tempo esgotado = senha errada
          }
        }, 500);
      });

      if (!resultado) {
        await clearPassword(); // limpa a senha travada no Firebase
        setPasswordError("Senha incorreta. Tente novamente.");
      }
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div className="logo-row">
            <div className="logo-icon">
              <Lock />
            </div>
            <h1 className="site-title">
              Controle de <span>Catraca</span>
            </h1>
          </div>
          <div className="site-subtitle">Sistema Inteligente de Acesso · Arduino + Firebase</div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="live-badge">
              <span className="live-dot" />
              SISTEMA ONLINE — TEMPO REAL
            </div>
          </div>
        </header>

        {error && (
          <div className="alert alert-error">
            <AlertCircle />
            <span>{error}</span>
          </div>
        )}
        {isLoading && !isSubmitting && (
          <div className="alert alert-loading">
            <svg className="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" strokeOpacity={0.3} />
              <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
            <span>CONECTANDO AO FIREBASE...</span>
          </div>
        )}

        <div className="grid-2">
          <div className="panel">
            <div className="panel-title">Entrada de Senha</div>

            {passwordError && (
              <div className="alert alert-error" style={{ marginBottom: "1rem" }}>
                <AlertCircle size={16} />
                <span>{passwordError}</span>
              </div>
            )}

            <PasswordInput
              onSubmit={handlePasswordSubmit}
              onInput={() => setPasswordError(null)}
              isLoading={isSubmitting || isLoading}
            />
          </div>
          <div className="panel">
            <div className="panel-title">Monitoramento</div>
            <StatusIndicator
  status={gateStatus.status as any}
  vagaOcupada={gateStatus.vagaOcupada}
  tempoMinutos={gateStatus.tempoEstacionadoMinutos}
  tempoSegundos={gateStatus.tempoEstacionadoSegRest}
/>
          </div>
        </div>

        <footer className="footer">
          <p>CATRACA CTRL v2.0 · ARDUINO + FIREBASE REALTIME DATABASE</p>
          <p>CONEXÃO CRIPTOGRAFADA · DADOS ATUALIZADOS EM TEMPO REAL</p>
        </footer>
      </div>
    </div>
  );
}