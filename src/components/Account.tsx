import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import useAuthStore from "@/store/useAuthStore";
import useLogoutSidebarStore from "@/store/useLogoutSidebarStore";
import { toast } from "sonner";
import { tokenStorage } from "@/utils/token";

export function LogoutSidebar() {
  const [loadingMock, setLoadingMock] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const logoutBarStatus = useLogoutSidebarStore((state) => state.logoutBarStatus);
  const closeLogoutBar = useLogoutSidebarStore((state) => state.closeLogoutBar);

  const [signingOut, setSigningOut] = useState(false);

  const email = user?.email ?? "";

  const handleChangeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingMock(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setNewEmail("");
    setShowEmailForm(false);
    setMessage("Email modifié avec succès.");
    setLoadingMock(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingMock(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setCurrentPassword("");
    setNewPassword("");
    setShowPasswordForm(false);
    setMessage("Mot de passe modifié avec succès.");
    setLoadingMock(false);
  };

  const handleConfigure2FA = () => {
    navigate("/parametres/methode-connexion");
  };

  const handleLogoutAllDevices = () => {
    setMessage("Toutes les autres sessions ont été déconnectées.");
  };

  const handleDeleteAccount = () => {
    setMessage("Suppression du compte simulée.");
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    tokenStorage.remove();
    logout();
    toast.success("Déconnexion réussie");
    closeLogoutBar();
    navigate("/connexion", { replace: true });
    setSigningOut(false);
  };

  if (!logoutBarStatus) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={closeLogoutBar}
      />

      <aside className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-6xl flex-col overflow-y-auto border-l border-border bg-background shadow-2xl transition-transform duration-300">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-foreground">
            Mon profil / Sécurité du compte
          </h2>

          <button
            onClick={closeLogoutBar}
            className="rounded-md p-2 text-muted-foreground hover:bg-muted"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-screen px-4 py-12">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-border bg-card shadow-elegant">
            <div className="p-8 sm:p-6 lg:p-8">
              <section className="mb-8">
                <h3 className="mb-2 text-md font-semibold text-foreground">
                  Email / Mot de passe
                </h3>
                <hr className="mb-4 border-border" />

                {message && (
                  <div className="mb-6 rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground shadow-soft">
                    {message}
                  </div>
                )}

                <div className="space-y-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-md flex-1">
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={email}
                        className="w-full cursor-not-allowed rounded-md border border-border bg-muted px-3 py-2.5 text-sm text-muted-foreground"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setShowEmailForm((v) => !v);
                        setShowPasswordForm(false);
                        setMessage("");
                      }}
                      className="whitespace-nowrap rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                    >
                      Modifier l’email
                    </button>
                  </div>

                  {showEmailForm && (
                    <form
                      onSubmit={handleChangeEmail}
                      className="rounded-xl border border-border bg-background p-4 shadow-soft"
                    >
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Nouvel email
                      </label>
                      <input
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        placeholder="ex: nom@email.com"
                        className="w-full rounded-md border border-border bg-card px-3 py-2.5 text-xs text-foreground outline-none"
                      />

                      <div className="mt-4 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowEmailForm(false)}
                          className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          disabled={loadingMock}
                          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
                        >
                          {loadingMock ? "Enregistrement..." : "Enregistrer"}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-md flex-1">
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Mot de passe
                      </label>
                      <input
                        type="password"
                        disabled
                        defaultValue="**********"
                        className="w-full cursor-not-allowed rounded-md border border-border bg-muted px-3 py-2.5 text-sm tracking-widest text-muted-foreground"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setShowPasswordForm((v) => !v);
                        setShowEmailForm(false);
                        setMessage("");
                      }}
                      className="whitespace-nowrap rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                    >
                      Modifier le mot de passe
                    </button>
                  </div>

                  {showPasswordForm && (
                    <form
                      onSubmit={handleChangePassword}
                      className="rounded-xl border border-border bg-background p-4 shadow-soft"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-foreground">
                            Mot de passe actuel
                          </label>
                          <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-foreground">
                            Nouveau mot de passe
                          </label>
                          <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowPasswordForm(false)}
                          className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          disabled={loadingMock}
                          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
                        >
                          {loadingMock ? "Enregistrement..." : "Enregistrer"}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex items-center justify-between rounded-xl border border-border bg-background p-5">
                    <div>
                      <h3 className="font-medium text-foreground">
                        Authentification à deux facteurs
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Renforce la sécurité du compte en activant une deuxième méthode d’authentification.
                      </p>
                      <div className="mt-3">
                        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                          Non activée
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleConfigure2FA}
                      className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                    >
                      Configurer
                    </button>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-md font-semibold text-foreground">
                  Accès support
                </h3>
                <hr className="mb-4 border-border" />

                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="mb-1 text-sm font-medium text-foreground">
                        Déconnexion de tous les appareils
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Déconnecte toutes les autres sessions actives sur les autres appareils.
                      </p>
                    </div>

                    <button
                      onClick={handleLogoutAllDevices}
                      className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      Déconnecter
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="mb-1 text-sm font-medium text-destructive">
                        Supprimer mon compte
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Supprime définitivement le compte et retire l’accès à tous les espaces de travail.
                      </p>
                    </div>

                    <button
                      onClick={handleDeleteAccount}
                      className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90"
                    >
                      Supprimer
                    </button>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-60"
                    >
                      {signingOut ? "Déconnexion..." : "Se déconnecter"}
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}