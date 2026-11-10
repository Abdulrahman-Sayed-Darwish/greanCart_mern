import Skeleton from "../ui/Skeleton";

const OrderItemSkeleton = () => (
  <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div className="flex items-center gap-4">
      <Skeleton className="w-20 h-20 md:w-24 md:h-24 rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
    <div className="space-y-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-3 w-20" />
    </div>
    <Skeleton className="hidden md:block h-10 w-20" />
    <Skeleton className="h-10 w-full md:w-28 rounded-lg" />
  </div>
);

const OrderCardSkeleton = () => (
  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-4 w-28" />
    </div>
    <div className="divide-y divide-gray-100">
      <OrderItemSkeleton />
    </div>
  </div>
);

const MyOrdersSkeleton = ({ count = 2 }) => (
  <div className="space-y-8">
    {Array.from({ length: count }).map((_, i) => (
      <OrderCardSkeleton key={i} />
    ))}
  </div>
);

export default MyOrdersSkeleton;
