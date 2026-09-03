import { cn } from "@/lib/utils";

export function JsonLd({ data, className }: { data: object; className?: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      className={cn("hidden", className)}
    />
  );
}