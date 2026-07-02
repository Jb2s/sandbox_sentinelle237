import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Mail, Loader2, CheckCircle2 } from "lucide-react";

export default function VerifyEmailPendingView() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const [status, setStatus] = useState("Vérifie ton email pour activer ton compte.");
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

useEffect(() => {
  if (!email) {
    setError("Email manquant.");
    setLoading(false);
    return;
  }

  const url = `${import.meta.env.VITE_API_URL}/api/auth/verify-email/stream?email=${encodeURIComponent(email)}`;
  const es = new EventSource(url);

  console.log("Connecting to SSE at:", url);

  // 👇 Ajoute ces logs ici
  es.addEventListener("connected", (event) => {
    console.log("SSE connected:", event.data);

    try {
      const data = JSON.parse(event.data);
      if (data.message) setStatus(data.message);
    } catch {
      setStatus("En attente de vérification.");
    }
  });

  es.addEventListener("email_verified", (event) => {
    console.log("SSE email_verified reçu:", event.data);

    try {
      const data = JSON.parse(event.data);

      if (
        data.type === "email_verified" ||
        data.isVerified === true ||
        data.success === true
      ) {
        setVerified(true);
        setStatus("Ton compte est maintenant vérifié.");
        setLoading(false);

        setTimeout(() => {
          navigate("/connexion", {
            state: {
              message: "Ton compte a été vérifié. Tu peux te connecter.",
            },
          });
        }, 2500);
      }
    } catch (err) {
      console.error("Erreur JSON:", err);
    }
  });

  es.onerror = (err) => {
    console.log("SSE error:", err);

    setError("Connexion temps réel interrompue.");
    setLoading(false);
    es.close();
  };

  return () => es.close();
}, [email, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-soft p-4 sm:p-6">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-l flex items-center justify-center shadow-glow">
            <img
              src="/logo fl.png"
              alt="Sentinelle 237"
              className="w-5 h-5"
            />
          </div>

          <span className="font-display font-bold text-2xl tracking-tight text-foreground">
            Sentinelle 237
          </span>
        </div>

        <div className="rounded-3xl border border-border bg-card shadow-elegant p-6 sm:p-8 text-center">
          <div className="flex justify-center mb-4">
            {verified ? (
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            ) : (
              <Mail className="w-12 h-12 text-primary" />
            )}
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
            Vérification de l'email
          </h1>

          <p className="text-sm text-muted-foreground mt-3">{status}</p>

          {email && (
            <p className="text-xs text-muted-foreground mt-2">{email}</p>
          )}

          {loading && !verified && (
            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Attente de validation...</span>
            </div>
          )}

          {error && (
            <p className="mt-4 text-sm text-red-500 font-medium">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}