import { Car, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

interface StatusIndicatorProps {
  status: "livre" | "ocupado" | "aguardando_sensor" | "loading";
  vagaOcupada: boolean;
  tempoMinutos: number;
  tempoSegundos: number;
}

export default function StatusIndicator({ status, vagaOcupada, tempoMinutos, tempoSegundos }: StatusIndicatorProps) {
  const info: Record<string, { label: string; desc: string; Icon: any; code: string }> = {
    livre: {
      label: "LIVRE",
      desc: "Vaga disponível — acesso liberado",
      Icon: CheckCircle2,
      code: "ST_01",
    },
    ocupado: {
      label: "OCUPADO",
      desc: "Vaga em uso — acesso bloqueado",
      Icon: Car,
      code: "ST_02",
    },
    aguardando_sensor: {
      label: "AGUARDANDO",
      desc: "Senha aceita — aguardando entrada do veículo",
      Icon: Clock,
      code: "ST_03",
    },
    loading: {
      label: "OFFLINE",
      desc: "Conectando ao servidor Firebase...",
      Icon: AlertCircle,
      code: "ST_00",
    },
  };

  const resolvedStatus: string =
    status === "aguardando_sensor"
      ? "aguardando_sensor"
      : vagaOcupada
      ? "ocupado"
      : "livre";

  const { label, desc, Icon, code } = info[resolvedStatus] ?? info.loading;
  const cls = resolvedStatus;

  const now = new Date();
  const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const dateStr = now.toLocaleDateString("pt-BR");

  const tempoFormatado = `${String(tempoMinutos).padStart(2, "0")}:${String(tempoSegundos).padStart(2, "0")}`;

  return (
    <div>
      <div className={`status-main ${cls}`}>
        <div className="status-row">
          <div>
            <div className="status-label">STATUS DA CATRACA</div>
            <div className={`status-name ${cls}`}>{label}</div>
            <div className="status-desc">{desc}</div>
          </div>
          <div className={`status-ring ${cls}`}>
            <Icon />
          </div>
        </div>
      </div>

      <div className="vaga-card" style={{
        marginBottom: "0.75rem",
        borderColor: vagaOcupada ? "rgba(255,136,0,0.3)" : "rgba(0,255,136,0.3)"
      }}>
        <div>
          <div className="vaga-label">SITUAÇÃO DA VAGA</div>
          <div className="vaga-value" style={{ color: vagaOcupada ? "var(--accent-orange)" : "var(--accent-green)" }}>
            {vagaOcupada ? "OCUPADA" : "LIVRE"}
          </div>
        </div>
        <div className="vaga-icon" style={{
          background: vagaOcupada ? "rgba(255,136,0,0.1)" : "rgba(0,255,136,0.1)",
          border: `1px solid ${vagaOcupada ? "rgba(255,136,0,0.3)" : "rgba(0,255,136,0.3)"}`,
        }}>
          <Car style={{ color: vagaOcupada ? "var(--accent-orange)" : "var(--accent-green)" }} />
        </div>
      </div>

      {vagaOcupada && (
        <div className="vaga-card" style={{
          marginBottom: "0.75rem",
          borderColor: "rgba(0,200,255,0.3)"
        }}>
          <div>
            <div className="vaga-label">TEMPO ESTACIONADO</div>
            <div className="vaga-value" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)", fontSize: "1.4rem" }}>
              {tempoFormatado}
            </div>
          </div>
          <div className="vaga-icon" style={{
            background: "rgba(0,200,255,0.08)",
            border: "1px solid rgba(0,200,255,0.3)",
          }}>
            <Clock style={{ color: "var(--accent)" }} />
          </div>
        </div>
      )}

      <div className="data-strip">
        <div className="data-chip">
          <div className="data-chip-label">HORA</div>
          <div className="data-chip-value">{timeStr}</div>
        </div>
        <div className="data-chip">
          <div className="data-chip-label">DATA</div>
          <div className="data-chip-value">{dateStr}</div>
        </div>
        <div className="data-chip">
          <div className="data-chip-label">CÓDIGO</div>
          <div className="data-chip-value" style={{ color: "var(--accent)" }}>{code}</div>
        </div>
      </div>
    </div>
  );
}