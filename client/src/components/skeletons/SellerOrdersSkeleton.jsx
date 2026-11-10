import Skeleton from "../ui/Skeleton";

const SellerOrderCardSkeleton = () => (
  <div className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-lg border border-gray-200 bg-white shadow-sm">
    {/* Items */}
    <div className="space-y-2">
      <Skeleton className="w-12 h-12" />
      <Skeleton className="h-4 w-40" />
    </div>

    {/* Address */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
    </div>

    {/* Amount */}
    <Skeleton className="h-5 w-16" />

    {/* Meta */}
    <div className="space-y-2">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-5 w-16" />
    </div>
  </div>
);

const SellerOrdersSkeleton = ({ count = 4 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <SellerOrderCardSkeleton key={i} />
    ))}
  </>
);

export default SellerOrdersSkeleton;
