import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Seo from "../components/Seo.jsx";
import { assetUrl } from "../lib/appBase.js";
import { addressLine, phoneTel, whatsappDisplay, whatsappUrl } from "../lib/siteConfig.js";

const ComingSoonPage = () => (
  <main className="flex min-h-[100svh] flex-col items-center justify-center bg-white px-6 py-12 text-center">
    <Seo description="Hakan Yemcilik web sitesi yakında açılacaktır. Bize WhatsApp veya telefonla ulaşabilirsiniz." />
    <img
      src={assetUrl("logo.png")}
      alt="Hakan Yemcilik"
      width={1024}
      height={1024}
      className="h-48 w-48 md:h-60 md:w-60"
    />
    <h1 className="mt-8 max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-emeraldDark md:text-5xl">
      Web sitemiz yakında açılacaktır
    </h1>
    <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
      Bu sırada bize WhatsApp veya telefonla ulaşabilirsiniz.
    </p>
    <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-emeraldDark px-6 py-3 text-base font-bold text-white transition hover:brightness-110"
      >
        <FaWhatsapp size={20} aria-hidden />
        WhatsApp&apos;tan yazın
      </a>
      <a
        href={`tel:${phoneTel}`}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-emeraldDark/30 px-6 py-3 text-base font-bold text-emeraldDark transition hover:bg-emeraldDark/5"
      >
        <FiPhone size={18} aria-hidden />
        {whatsappDisplay}
      </a>
    </div>
    <p className="mt-10 text-sm text-slate-500">{addressLine}</p>
  </main>
);

export default ComingSoonPage;
