import Logo from "./Logo";

export default function Footer() {
  return (
    <footer data-header="dark" className="bg-ink text-white">
      <div className="container-x flex items-start justify-between gap-6 border-t border-white/10 py-6 text-xs leading-relaxed text-white/45 md:items-center md:py-8">
        <div className="flex items-center gap-8">
          {/* phones show the mark beside the closing CTA instead */}
          <Logo mono className="hidden h-[28px] w-auto text-white md:block" />
          <p>
            © 2026 Buss Sports Capital.
            <br className="md:hidden" /> All Rights Reserved.
          </p>
        </div>
        {/* Legal pages are pending counsel-approved text — no links until supplied */}
        <ul className="flex flex-col items-end gap-1 text-right md:flex-row md:gap-6">
          <li>Privacy Policy</li>
          <li>Terms of Use</li>
        </ul>
      </div>
    </footer>
  );
}
