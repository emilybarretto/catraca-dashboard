import { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue, remove, Database } from "firebase/database";

interface GateStatus {
  status: "livre" | "ocupado" | "aguardando_sensor" | "entrando" | "saindo";
  vagaOcupada: boolean;
  senhaValida: boolean;
  senha: string;
  tempoEstacionadoMinutos: number;
  tempoEstacionadoSegRest: number;
  tempoEstacionadoSegundos: number;
}

const firebaseConfig = {
  apiKey: "AIzaSyBGqh92wsQESKccPVLAvdhWY_toaMqrEPA",
  authDomain: "iot---sensor.firebaseapp.com",
  databaseURL: "https://iot---sensor-default-rtdb.firebaseio.com",
  projectId: "iot---sensor",
  storageBucket: "iot---sensor.appspot.com",
  messagingSenderId: "1068661181882",
  appId: "1:1068661181882:web:a1b2c3d4e5f6g7h8i9j0k1",
};

let db: Database | null = null;

const getDatabase_ = () => {
  if (!db) {
    const app = initializeApp(firebaseConfig);
    db = getDatabase(app);
  }
  return db;
};

export function useFirebaseGate() {
  const [gateStatus, setGateStatus] = useState<GateStatus>({
    status: "livre",
    vagaOcupada: false,
    senhaValida: false,
    senha: "",
    tempoEstacionadoMinutos: 0,
    tempoEstacionadoSegRest: 0,
    tempoEstacionadoSegundos: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const database = getDatabase_();
      const statusRef = ref(database, "/estacionamento");

      const unsubscribe = onValue(
        statusRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.val();
            setGateStatus({
              status: data.status || "livre",
              vagaOcupada: data.vagaOcupada || false,
              senhaValida: data.senhaValida || false,
              senha: data.senha || "",
              tempoEstacionadoMinutos: data.tempoEstacionadoMinutos || 0,
              tempoEstacionadoSegRest: data.tempoEstacionadoSegRest || 0,
              tempoEstacionadoSegundos: data.tempoEstacionadoSegundos || 0,
            });
          }
          setIsLoading(false);
        },
        (error) => {
          console.error("Firebase error:", error);
          setError("Erro ao conectar com Firebase");
          setIsLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error("Firebase initialization error:", err);
      setError("Erro ao inicializar Firebase");
      setIsLoading(false);
    }
  }, []);

  const sendPassword = async (password: string) => {
    try {
      setIsLoading(true);
      const database = getDatabase_();
      const senhaRef = ref(database, "/estacionamento/senha");
      await set(senhaRef, password);
      setError(null);
    } catch (err) {
      console.error("Error sending password:", err);
      setError("Erro ao enviar senha");
    } finally {
      setIsLoading(false);
    }
  };

  const clearPassword = async () => {
    try {
      const database = getDatabase_();
      const senhaRef = ref(database, "/estacionamento/senha");
      await remove(senhaRef);
    } catch (err) {
      console.error("Erro ao limpar senha:", err);
    }
  };

  return {
    gateStatus,
    isLoading,
    error,
    sendPassword,
    clearPassword,
  };
}