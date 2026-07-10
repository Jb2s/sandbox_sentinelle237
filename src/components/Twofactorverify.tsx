import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronDown, ChevronUp, KeyRound, Loader2 } from "lucide-react";

type Vue = "code" | "recuperation";

export default function TwoFactorVerifyPage() {
  const navigate = useNavigate();

  const [vue, setVue] = useState<Vue>("code");
  const [showOptions, setShowOptions] = useState(false);

  const [code, setCode] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleVerifyCode() {
    setErrorMessage("");
    if (!code.trim()) {
      setErrorMessage("Entre le code affiché dans ton application.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify-2fa-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ code }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || data?.error || "Code invalide.");

      navigate("/", { replace: true });
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyRecovery() {
    setErrorMessage("");
    if (!recoveryCode.trim()) {
      setErrorMessage("Entre un de tes codes de récupération.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify-2fa-recovery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ recoveryCode }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || data?.error || "Code de récupération invalide.");

      navigate("/", { replace: true });
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur serveur.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-soft px-4 py-10 text-foreground">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3">
          <img src="/logo fl.png" alt="Sentinelle 237" className="h-10 w-10" />
        </div>

        <div className="rounded-2xl border border-border bg-card p-7 shadow-elegant">
          {vue === "code" ? (
            <>
              <h1 className="text-center font-display text-xl font-semibold tracking-tight text-foreground">
                Authentification à deux facteurs
              </h1>
              <p className="mt-2 text-center text-sm leading-6 text-muted-foreground">
                Entre le code affiché dans ton application d’authentification ou ton
                extension navigateur.
              </p>

              <div className="mt-6">
                <Input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="— — — — — —"
                  maxLength={6}
                  inputMode="numeric"
                  autoFocus
                  className="border-input bg-background text-center text-sm tracking-widest"
                />
                {errorMessage && (
                  <p className="mt-2 text-sm font-medium text-destructive">{errorMessage}</p>
                )}
              </div>

              <Button
                type="button"
                onClick={handleVerifyCode}
                disabled={loading}
                className="mt-4 w-full bg-highlight text-highlight-foreground hover:bg-highlight/90"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Vérifier
              </Button>

              <button
                type="button"
                onClick={() => setShowOptions((s) => !s)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                Plus d’options
                {showOptions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {showOptions && (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage("");
                    setVue("recuperation");
                  }}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2 text-sm font-medium text-primary transition hover:bg-muted"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Code de récupération 2FA
                </button>
              )}
            </>
          ) : (
            <>
              <h1 className="text-center font-display text-xl font-semibold tracking-tight text-foreground">
                Récupération 2FA
              </h1>
              <p className="mt-2 text-center text-sm leading-6 text-muted-foreground">
                Si tu ne peux pas accéder à ton appareil ou recevoir de code, saisis un
                de tes codes de récupération pour vérifier ton identité.
              </p>

              <div className="mt-6">
                <Input
                  value={recoveryCode}
                  onChange={(e) => setRecoveryCode(e.target.value)}
                  placeholder="xxxxx-xxxxx"
                  autoFocus
                  className="border-input bg-background text-center text-sm font-mono tracking-wider"
                />
                {errorMessage && (
                  <p className="mt-2 text-sm font-medium text-destructive">{errorMessage}</p>
                )}
              </div>

              <Button
                type="button"
                onClick={handleVerifyRecovery}
                disabled={loading}
                className="mt-4 w-full bg-highlight text-highlight-foreground hover:bg-highlight/90"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Vérifier
              </Button>

              <button
                type="button"
                onClick={() => {
                  setErrorMessage("");
                  setVue("code");
                }}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                Revenir au code de l’application
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}