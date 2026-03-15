import { Skeleton } from "@/components/ui/skeleton";

export default function ProductSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[3/4] w-full rounded-sm mb-4" />
      <Skeleton className="h-3 w-16 mb-2" />
      <Skeleton className="h-5 w-32 mb-2" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}
