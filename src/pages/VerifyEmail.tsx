import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate        = useNavigate();
  const token            = searchParams.get("token");

  const [status, setStatus]   = useState<"verification" | "succes" | "erreur">("verification");
  const [message, setMessage] = useState("Vérification en cours...");

  useEffect(() => {
    if (!token) {
      setStatus("erreur");
      setMessage("Token manquant dans le lien.");
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify-email?token=${token}`)
      .then(async (res) => {
        const data = await res.json();
        if (data.success) {
          setStatus("succes");
          setMessage(data.data.message || "Compte vérifié avec succès.");
          setTimeout(() => navigate("/connexion"), 2500);
        } else {
          setStatus("erreur");
          setMessage(data.error || "Erreur de vérification.");
        }
      })
      .catch(() => {
        setStatus("erreur");
        setMessage("Erreur de connexion au serveur.");
      });
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-soft p-4">
      <div className="rounded-3xl border border-border bg-card shadow-elegant p-8 text-center max-w-md">
        <div className="flex justify-center mb-4">
          {status === "succes" && <CheckCircle2 className="w-12 h-12 text-green-500" />}
          {status === "erreur" && <XCircle className="w-12 h-12 text-red-500" />}
          {status === "verification" && <Loader2 className="w-12 h-12 animate-spin text-primary" />}
        </div>
        <h1 className="font-display font-bold text-2xl">Vérification de l'email</h1>
        <p className="text-sm text-muted-foreground mt-3">{message}</p>
      </div>
    </div>
  );
}