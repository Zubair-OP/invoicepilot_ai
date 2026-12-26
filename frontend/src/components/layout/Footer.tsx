import Link from "next/link";
import BrandLogo from "@/components/common/BrandLogo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div>
            <BrandLogo size="sm" theme="dark" showBadge={false} href="/" />
            <p className="mt-4 max-w-xs leading-relaxed">AI invoicing for freelancers and small businesses.</p>
          </div>
          <div className="flex gap-16 sm:gap-24">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-sm font-semibold tracking-normal text-white">{column.title}</h2>
                <ul className="mt-3 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block py-1.5 text-sm transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-sm">
          &copy; {new Date().getFullYear()} InvoicePilot AI
        </p>
      </div>
    </footer>
  );
}
