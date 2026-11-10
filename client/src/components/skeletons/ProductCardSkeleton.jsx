import Skeleton from "../ui/Skeleton";

const ProductCardSkeleton = () => (
  <div className="border border-gray-200 rounded-md bg-white px-3 py-3 md:px-4">
    {/* Image */}
    <Skeleton className="w-full aspect-square mb-3" />

    {/* Category */}
    <Skeleton className="h-3 w-1/3 mb-2" />

    {/* Name */}
    <Skeleton className="h-4 w-4/5 mb-2" />

    {/* Rating */}
    <Skeleton className="h-3 w-1/2 mb-3" />

    {/* Price + button */}
    <div className="flex items-end justify-between">
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="h-8 w-16" />
    </div>
  </div>
);

export default ProductCardSkeleton;
