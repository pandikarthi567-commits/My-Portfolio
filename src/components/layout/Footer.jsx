import { FooterLabels as labels } from "../../data/footerData";
import { PROFILE } from "../../data/profileData";
import { useTheme } from "../../context/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();
  return (
    <footer
      className={`border-t py-8 px-5 sm:px-8 lg:px-14 text-xs font-mono transition-colors ${
        isDark
          ? "bg-[#090a0d] border-zinc-900 text-zinc-500"
          : "bg-[#f8f7f4] border-stone-200 text-zinc-500"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-script text-xl text-amber-400">
          {PROFILE.signature}
        </span>
        <span>
          © {new Date().getFullYear()} {PROFILE.name}{labels.builtWithReactTailwindFramerMotion}</span>
      </div>
    </footer>
  );
}
