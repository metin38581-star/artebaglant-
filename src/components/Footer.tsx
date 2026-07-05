import { companyInfo } from "@/data/products";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-arte-navy/50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <Logo className="h-24 w-auto sm:h-28 md:h-32" />
            <div className="hidden sm:block">
              <p className="font-display font-bold text-white">{companyInfo.name}</p>
              <p className="text-sm text-slate-500">{companyInfo.tagline}</p>
            </div>
          </div>

          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {companyInfo.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
