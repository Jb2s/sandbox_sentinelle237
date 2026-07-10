import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Copy, Download, Info, Loader2, PartyPopper } from "lucide-react";

type Step = 1 | 2 | 3;

/* ============================================================================
   Confetti — animation légère en CSS pure, aucune dépendance à installer.
   ============================================================================ */
const CONFETTI_COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#8b5cf6", "#ef4444"];

function Confetti({ count = 70 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.4,
        duration: 2.2 + Math.random() * 1.6,
        rotate: Math.random() * 360,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 6 + Math.random() * 6,
        drift: (Math.random() - 0.5) * 120,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes confetti-fall {
          0% {
            transform: translate(0, -10%) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(var(--drift), 340px) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.4,
            backgroundColor: p.color,
            borderRadius: 2,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
            // @ts-ignore - propriété custom consommée par le keyframe
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/* ============================================================================
   Page principale
   ============================================================================ */
export default function TwoFactorSetupPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>(1);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const handleCancel = () => {
    navigate("/connexion", { replace: true });
  };

  const handleContinue = async () => {
    setErrorMessage("");

    if (step === 1) {
      if (!code.trim()) {
        setErrorMessage("Entre le code affiché dans ton application.");
        return;
      }

      setLoading(true);

      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/auth/verify-2fa-code`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.message || data?.error || "Code invalide.");
        }

        // Le backend est censé renvoyer les codes de récupération générés
        // au moment de l'activation de la 2FA.
        setRecoveryCodes(Array.isArray(data?.recoveryCodes) ? data.recoveryCodes : []);
        setStep(2);
      } catch (err: any) {
        setErrorMessage(err.message || "Erreur serveur.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (step === 2) {
      // Simple transition locale — les codes ont déjà été générés par le backend.
      setStep(3);
      setTimeout(() => navigate("/", { replace: true }), 3200);
    }
  };

  function handleCopyCodes() {
    navigator.clipboard?.writeText(recoveryCodes.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownloadCodes() {
    const blob = new Blob([recoveryCodes.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sentinelle237-codes-de-recuperation.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  const StepDot = ({ n }: { n: Step }) => {
    const active = step === n;
    const done = step > n;

    return (
      <div
        className={[
          "flex h-8 w-8 items-center justify-center rounded-full border font-semibold transition-smooth sm:h-8 sm:w-8 sm:text-xs",
          active
            ? "border-primary bg-primary text-primary-foreground shadow-glow"
            : done
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-card text-muted-foreground",
        ].join(" ")}
      >
        {done ? <Check className="h-4 w-4" /> : n}
      </div>
    );
  };

  return (
    
    <div className="min-h-screen bg-gradient-soft px-4 py-8 text-foreground sm:px-6 sm:py-10">
        {step === 3 && <Confetti />}
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-row items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-l flex items-center justify-center shadow-glow">
                    <img
                      src="/logo fl.png"
                      alt="Sentinelle 237"
                      className="w-6 h-6"
                    />
                  </div>  <h1 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-2xl">
            {step === 3 ? "Authentification à deux facteurs" : "Activer l'authentification à deux facteurs"}
          </h1>
        </div>
        <div className="mt-5 flex items-center justify-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <StepDot n={1} />
            <div className={`h-[2px] w-10 sm:w-16 ${step > 1 ? "bg-primary border-dashed" : "bg-border"}`} />
            <StepDot n={2} />
            <div className={`h-[2px]  w-10 sm:w-16 ${step > 2 ? "bg-primary" : "bg-border"}`} />
            <StepDot n={3} />
          </div>
        </div>

        <div className="relative mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-elegant sm:p-7">
          {step === 1 && (
            <>
              <h2 className="text-lg font-semibold text-foreground sm:text-lg">
                Configurer l’application d’authentification
              </h2>

              <p className="mt-3 text-xs leading-6 text-muted-foreground">
                Installez une application d’authentification, telle qu'{" "}
                <a href="#" className="font-medium text-primary underline">Authy </a>,{" "}
                <a href="#" className="font-medium text-primary underline">1Password</a>,{" "}
                <a href="#" className="font-medium text-primary underline">Google Authenticator</a>{" "}
                , afin de générer des codes de vérification à usage unique et renforcer la sécurité de votre compte.
              </p>

              <p className="mt-5 text-sm font-semibold text-foreground">Scanner le QR code</p>

              <p className="mt-1 text-xs leading-6 text-muted-foreground">
                Ouvrez votre application d’authentification et scannez le QR Code ci-dessous pour ajouter votre compte. Si vous avez besoin d'aide,{" "}
                <a href="#" className="text-primary underline">consultez notre guide sur l’authentification à deux facteurs (2FA)</a>.
              </p>

              <div className="mt-5 inline-flex rounded-sm border border-border bg-background p-3 shadow-soft">
                <div className="flex h-36 w-36 items-center justify-center rounded-none bg-white">
                  <img
                    src="/qr-code-scanner-sentinelle"
                    alt="QR code"
                    className="h-32 w-32 object-contain"
                  />
                </div>
              </div>

              <p className="mt-5 text-xs leading-6 text-muted-foreground">
                Impossible de scanner ? Tu peux utiliser la{" "}
                <a href="#" className="font-medium text-primary underline">clé de configuration</a>{" "}
                pour configurer manuellement ton application.
              </p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-foreground">
                  Entrez le code à 6 chiffres
                </p>

                <Input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="— — — — — —"
                  className="mt-2 w-48 border-input bg-background text-sm"
                  maxLength={6}
                  inputMode="numeric"
                />

                {errorMessage && (
                  <p className="mt-2 text-sm font-medium text-destructive">{errorMessage}</p>
                )}
              </div>

              <div className="mt-7 border-t border-border pt-4">
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Annuler
                  </button>

                  <Button
                    type="button"
                    onClick={handleContinue}
                    disabled={loading}
                    className="min-w-28 bg-highlight text-highlight-foreground hover:bg-highlight/90"
                  >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Vérifier et continuer
                  </Button>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-lg font-semibold text-foreground sm:text-lg">
                Télécharge tes codes de récupération
              </h2>

              <p className="mt-3 text-xs leading-6 text-muted-foreground">
                Tu peux utiliser un code de récupération comme second facteur si tu perds
                l’accès à ton appareil. Nous te recommandons de les enregistrer avec un
                gestionnaire de mots de passe sécurisé comme{" "}
                <a href="#" className="font-medium text-primary underline">Keeper </a>,{" "}
                <a href="#" className="font-medium text-primary underline">Authy</a> ou{" "}
                <a href="#" className="font-medium text-primary underline">1Password</a>.
              </p>

              <div className="mt-5 flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Conserve tes codes de récupération en lieu sûr
                  </p>
                  <p className="mt-0.5 text-xs leading-6 text-muted-foreground">
                    Si tu perds ton appareil et n’as pas tes codes de récupération, tu
                    perdras l’accès à ton compte.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-background p-6">
                {recoveryCodes.length > 0 ? (
                  <div className="grid grid-cols-1 gap-y-2.5 gap-x-8 font-mono text-sm text-foreground sm:grid-cols-2">
                    {recoveryCodes.map((c) => (
                      <div key={c} className="flex items-center gap-2">
                        <span className="text-muted-foreground">•</span>
                        {c}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-sm text-muted-foreground">
                    Aucun code de récupération reçu du serveur.
                  </p>
                )}
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyCodes}
                  disabled={recoveryCodes.length === 0}
                >
                  {copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
                  {copied ? "Copié" : "Copier"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleDownloadCodes}
                  disabled={recoveryCodes.length === 0}
                  className="bg-highlight text-highlight-foreground hover:bg-highlight/90"
                >
                  <Download className="mr-1.5 h-3.5 w-3.5" />
                  Télécharger
                </Button>
              </div>

              <div className="mt-7 border-t border-border pt-4">
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Annuler
                  </button>

                  <Button
                    type="button"
                    onClick={handleContinue}
                    className="min-w-56 bg-highlight text-highlight-foreground hover:bg-highlight/90"
                  >
                    J’ai enregistré mes codes de récupération
                  </Button>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            
            <div className="relative py-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 shadow-glow">
                <PartyPopper className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-primary">
                Félicitations, la 2FA est activée !
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Votre compte sur Sentinelle 237 est maintenant protégé par une double
                vérification. Redirection en cours...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}