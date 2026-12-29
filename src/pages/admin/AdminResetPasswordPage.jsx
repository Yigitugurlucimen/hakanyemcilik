import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Seo from "../../components/Seo";
import { useAuth } from "../../context/AuthContext";

const MIN_PASSWORD_LENGTH = 12;

const inputClass = "mt-1 w-full rounded-xl border border-emeraldDark/20 px-3 py-2 text-sm";
const labelClass = "mt-4 block text-xs font-semibold uppercase text-emeraldDark/80";

/** E-postadaki baglanti Supabase oturumu acar; sifre o oturumla degistirilir. */
const AdminResetPasswordPage = () => {
  const { isAuthenticated, loading, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`);
      return;
    }
    if (password !== passwordAgain) {
      setError("Şifreler aynı değil.");
      return;
    }

    setSubmitting(true);
    try {
      await updatePassword(password);
      navigate("/panel", { replace: true });
    } catch (updateError) {
      setError(updateError.message || "Şifre değiştirilemedi.");
      setSubmitting(false);
    }
  };

  let content;
  if (loading) {
    content = <p className="mt-3 text-sm text-gray-600">Bağlantı kontrol ediliyor...</p>;
  } else if (!isAuthenticated) {
    content = (
      <>
        <p className="mt-3 text-sm text-gray-600">
          Bağlantı geçersiz veya süresi dolmuş. Yeni bir bağlantı isteyin.
        </p>
        <Link
          to="/panel/sifremi-unuttum"
          className="mt-6 block text-center text-sm font-semibold text-emeraldDark underline"
        >
          Yeni bağlantı iste
        </Link>
      </>
    );
  } else {
    content = (
      <form onSubmit={handleSubmit}>
        <label className={labelClass}>
          Yeni şifre (en az {MIN_PASSWORD_LENGTH} karakter)
          <input
            type="password"
            autoComplete="new-password"
            className={inputClass}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <label className={labelClass}>
          Yeni şifre (tekrar)
          <input
            type="password"
            autoComplete="new-password"
            className={inputClass}
            value={passwordAgain}
            onChange={(event) => setPasswordAgain(event.target.value)}
            required
          />
        </label>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-full bg-emeraldDark py-3 text-sm font-bold uppercase text-white disabled:opacity-60"
        >
          {submitting ? "Kaydediliyor..." : "Şifreyi kaydet"}
        </button>
      </form>
    );
  }

  return (
    <div className="grid min-h-screen place-content-center bg-slate-50 px-4">
      <Seo title="Yeni şifre belirle" noindex />
      <div className="w-full max-w-md rounded-2xl border border-emeraldDark/10 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-emeraldDark">Yeni şifre belirle</h1>
        {content}
      </div>
    </div>
  );
};

export default AdminResetPasswordPage;
