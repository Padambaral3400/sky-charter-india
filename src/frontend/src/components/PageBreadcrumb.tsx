import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { createBreadcrumbSchema } from "@/utils/seoSchemas";
import { ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface BreadcrumbEntry {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  items: BreadcrumbEntry[];
  /** Set true when the parent page already injects a breadcrumb JSON-LD schema */
  skipSchema?: boolean;
}

const BASE_URL = "https://skycharterindia.com";

export function PageBreadcrumb({
  items,
  skipSchema = false,
}: PageBreadcrumbProps) {
  const allItems: BreadcrumbEntry[] = [{ label: "Home", href: "/" }, ...items];

  const schemaItems = allItems.map((item) => ({
    name: item.label,
    url: item.href
      ? `${BASE_URL}${item.href === "/" ? "" : item.href}`
      : BASE_URL,
  }));

  return (
    <>
      {!skipSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(createBreadcrumbSchema(schemaItems))}
          </script>
        </Helmet>
      )}
      <nav
        aria-label="Breadcrumb"
        className="px-6 py-3 border-b border-white/5 bg-[#111111]/60"
      >
        <div className="max-w-6xl mx-auto">
          <Breadcrumb>
            <BreadcrumbList className="flex-wrap gap-y-1">
              {allItems.map((item, index) => {
                const isLast = index === allItems.length - 1;
                return (
                  <BreadcrumbItem key={`${item.label}-${index}`}>
                    {!isLast ? (
                      <>
                        <BreadcrumbLink
                          href={item.href ?? "/"}
                          className="font-ui text-xs text-white/40 hover:text-[#D4AF37] transition-colors duration-200"
                        >
                          {item.label}
                        </BreadcrumbLink>
                        {index < allItems.length - 1 && (
                          <BreadcrumbSeparator>
                            <ChevronRight className="w-3 h-3 text-[#D4AF37]/50" />
                          </BreadcrumbSeparator>
                        )}
                      </>
                    ) : (
                      <BreadcrumbPage className="font-ui text-xs text-[#D4AF37]/80 font-medium">
                        {item.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </nav>
    </>
  );
}
