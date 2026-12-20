import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
};

export default function Breadcrumb({ items, tone = "dark" }: BreadcrumbProps) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol
        className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors hover:underline underline-offset-4 ${
              isDark ? "hover:text-white" : "hover:text-[#2563EB]"
            }`}
          >
            Home
          </Link>
        </li>

        {items.map((item, index) => {
          const isLastItem = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2.5">
              <span aria-hidden="true" className={isDark ? "text-slate-500" : "text-slate-400"}>
                /
              </span>
              {item.href && !isLastItem ? (
                <Link
                  href={item.href}
                  className={`transition-colors hover:underline underline-offset-4 ${
                    isDark ? "hover:text-white" : "hover:text-[#2563EB]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={`font-medium ${isDark ? "text-white" : "text-[#10233F]"}`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}