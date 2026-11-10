import Skeleton from "../ui/Skeleton";

const ProductRowSkeleton = () => (
  <tr>
    <td className="px-4 py-3">
      <div className="flex items-center gap-3">
        <Skeleton className="w-14 h-14 shrink-0" />
        <Skeleton className="h-4 w-32" />
      </div>
    </td>
    <td className="px-4 py-3">
      <Skeleton className="h-4 w-20" />
    </td>
    <td className="px-4 py-3 hidden md:table-cell">
      <Skeleton className="h-4 w-14" />
    </td>
    <td className="px-4 py-3">
      <Skeleton className="h-6 w-11 rounded-full" />
    </td>
  </tr>
);

const ProductListSkeleton = ({ rows = 6 }) => (
  <div className="w-full max-w-4xl overflow-hidden rounded-lg bg-white border border-gray-200 shadow-sm">
    <table className="w-full border-collapse text-left text-sm text-gray-600">
      <thead className="bg-gray-50 text-gray-800 uppercase text-xs tracking-wider border-b border-gray-200">
        <tr>
          <th className="px-4 py-3 font-semibold">Product</th>
          <th className="px-4 py-3 font-semibold">Category</th>
          <th className="px-4 py-3 font-semibold hidden md:table-cell">
            Selling Price
          </th>
          <th className="px-4 py-3 font-semibold">In Stock</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {Array.from({ length: rows }).map((_, i) => (
          <ProductRowSkeleton key={i} />
        ))}
      </tbody>
    </table>
  </div>
);

export default ProductListSkeleton;
