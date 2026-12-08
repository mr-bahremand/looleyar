import { serializeJsonLd } from "@/lib/json-ld";
import { cn } from "@/lib/utils";

export function JsonLd({ data, className }: { data: object; className?: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
      className={cn("hidden", className)}
    />
  );
}