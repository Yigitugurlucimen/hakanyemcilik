import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo";
import { useAuth } from "../../context/AuthContext";

const AdminForgotPasswordPage = () => {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (resetError) {
      setError(resetError.message || "E-posta gönderilemedi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen place-content-center bg-slate-50 px-4">
      <Seo title="Şifremi unuttum" noindex />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-emeraldDark/10 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-black text-emeraldDark">Şifremi unuttum</h1>
        <p className="mt-3 text-sm text-gray-600">
          Panel hesabınızın e-posta adresini yazın, şifre belirleme bağlantısı gönderelim.
        </p>

        <label className="mt-6 block text-xs font-semibold uppercase text-emeraldDark/80">
          E-posta
          <input
            type="email"
            autoComplete="email"
            className="mt-1 w-full rounded-xl border border-emeraldDark/20 px-3 py-2 text-sm"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        {sent ? (
          <p className="mt-4 text-sm text-emeraldDark">
            Bu adres kayıtlıysa bağlantı gönderildi. Gereksiz (spam) klasörüne de bakın.
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-full bg-emeraldDark py-3 text-sm font-bold uppercase text-white disabled:opacity-60"
        >
          {submitting ? "Gönderiliyor..." : "Bağlantı gönder"}
        </button>

        <Link to="/panel/login" className="mt-4 block text-center text-sm text-emeraldDark underline">
          Girişe dön
        </Link>
      </form>
    </div>
  );
};

export default AdminForgotPasswordPage;
