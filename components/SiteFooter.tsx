import Link from "@/components/Link";

const CONTACTS = [
  { href: "mailto:ljh86029926@gmail.com", label: "ljh86029926@gmail.com" },
  { href: "https://www.linkedin.com/in/ljh000323/", label: "LinkedIn" },
  { href: "https://github.com/NoMoreViolence", label: "GitHub" },
];

export default function SiteFooter({
  firstYear,
  lastYear,
}: {
  firstYear?: number;
  lastYear?: number;
}) {
  return (
    <footer className="page-frame mt-24 pb-14 md:mt-32">
      <div className="page-grid gap-y-4 border-t border-rule pt-8 text-sm">
        <p className="text-ink-soft">
          {firstYear && lastYear && `${firstYear}–${lastYear}`}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {CONTACTS.map((contact) => (
            <li key={contact.href}>
              <Link
                href={contact.href}
                className="font-semibold underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-ink"
              >
                {contact.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
