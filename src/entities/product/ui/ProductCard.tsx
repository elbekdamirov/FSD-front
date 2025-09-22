import { memo, type FC } from "react";
import { IoCartOutline } from "react-icons/io5";

export const ProductCard: FC<{ item: any }> = memo(({ item }) => {
  const discount = item.discountPercentage
    ? (item.price - (item.price * item.discountPercentage) / 100).toFixed(2)
    : null;

  return (
    <div className="border font-lexend border-[#EFEFEF] rounded-xl overflow-hidden  relative group">
      <div>
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-64 object-cover"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
          {item.title}
        </h3>

        <div className="flex items-center gap-2">
          {discount ? (
            <>
              <span className="text-[28px] font-semibold">${discount}</span>
              <span className="text-[#70737C] line-through text-sm">
                ${item.price}
              </span>
            </>
          ) : (
            <span className="text-gray-900 font-semibold">${item.price}</span>
          )}
        </div>
      </div>

      <button className="absolute bottom-3 right-3 p-2 rounded-md border border-gray-200 text-green-700 transition">
        <IoCartOutline />
      </button>
    </div>
  );
});
