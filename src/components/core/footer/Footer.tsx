import { Link } from "react-router-dom";
import { Instagram, MapPin, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.75a8.27 8.27 0 0 0 4.84 1.55V6.85a4.85 4.85 0 0 1-1.07-.16z"/>
  </svg>
);

export function Footer() {
  const { t } = useTranslation();

  const links = [
    { to: "/produse", label: t("footer.products") },
    { to: "/despre", label: t("footer.about") },
    { to: "/termeni", label: t("footer.terms") },
    { to: "/confidentialitate", label: t("footer.privacy") },
  ];

  const socials = [
    { Icon: Instagram, href: "https:/www./instagram.com/melisfera_md" },
    { Icon: TikTokIcon, href: "https://www.tiktok.com/@melisfera" },
  ];

  return (
    <footer className="bg-amber-50 dark:bg-black border-t border-amber-100 dark:border-neutral-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          <div className="space-y-4">
            <span className="text-2xl font-bold text-amber-900 dark:text-amber-400">Melisfera</span>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-amber-900 dark:text-amber-400">{t("footer.info")}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-amber-900 dark:text-amber-400">{t("footer.contact")}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Raionul Călărași, Republica Moldova</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span>+373 610 58292</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <span>salut@melisfera.md</span>
              </li>
            </ul>
            <div className="pt-4 flex gap-4">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-amber-100 dark:border-neutral-800 text-center text-gray-500 dark:text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Melisfera. {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}