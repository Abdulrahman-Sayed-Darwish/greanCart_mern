import Skeleton from "../ui/Skeleton";

export const CartItemSkeleton = () => (
  <div className="grid grid-cols-[2fr_1fr_1fr] items-center py-4 border-b border-gray-100">
    <div className="flex items-center md:gap-6 gap-3">
      <Skeleton className="w-20 h-20 md:w-24 md:h-24 rounded-lg shrink-0" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-32 hidden md:block" />
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-20" />
      </div>
    </div>
    <Skeleton className="h-4 w-14 mx-auto" />
    <Skeleton className="h-8 w-8 rounded-full mx-auto" />
  </div>
);

export const CartItemsSkeleton = ({ count = 3 }) =>
  Array.from({ length: count }).map((_, i) => <CartItemSkeleton key={i} />);

export const AddressSkeleton = () => (
  <div className="mt-2 bg-white p-3 rounded-lg border border-gray-200 space-y-2">
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-2/3" />
  </div>
);
