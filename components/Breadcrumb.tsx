import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-slate-300">
        <li>
          <Link
            href="/"
            className="transition hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            Home
          </Link>
        </li>

        {items.map((item, index) => {
          const isLastItem = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-3">
              <span aria-hidden="true" className="text-slate-500">
                /
              </span>

              {item.href && !isLastItem ? (
                <Link
                  href={item.href}
                  className="transition hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-white">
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