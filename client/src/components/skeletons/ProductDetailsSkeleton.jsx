import Skeleton from "../ui/Skeleton";
import ProductCardSkeleton from "./ProductCardSkeleton";

const ProductDetailsSkeleton = () => (
  <div className="max-w-6xl w-full px-6 mt-14 mx-auto">
    {/* Breadcrumb */}
    <Skeleton className="h-4 w-72" />

    <div className="flex flex-col md:flex-row gap-16 mt-6">
      {/* Gallery */}
      <div className="flex gap-3">
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="w-24 h-24" />
          ))}
        </div>
        <Skeleton className="w-full md:w-100 h-96" />
      </div>

      {/* Info */}
      <div className="w-full md:w-1/2 space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-28" />
        <div className="space-y-2 pt-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-3 w-36" />
        </div>
        <div className="space-y-2 pt-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-4/6" />
        </div>
        <div className="flex gap-4 pt-6">
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </div>
    </div>

    {/* Related */}
    <div className="mt-20">
      <Skeleton className="h-7 w-48 mb-6" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);

export default ProductDetailsSkeleton;
