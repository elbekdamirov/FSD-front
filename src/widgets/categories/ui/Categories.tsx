import { memo } from "react";
import { FaLeaf } from "react-icons/fa";
import { GiKnifeFork, GiStrawberry, GiTomato } from "react-icons/gi";
import { MdLocalFlorist } from "react-icons/md";
import { TbCards } from "react-icons/tb";

const categories = [
  { id: 1, label: "ALL", icon: <FaLeaf /> },
  { id: 2, label: "BUNDLES", icon: <TbCards /> },
  { id: 3, label: "HERBS", icon: <FaLeaf /> },
  { id: 4, label: "VEGETABLES", icon: <GiTomato /> },
  { id: 5, label: "FRUITS", icon: <GiStrawberry /> },
  { id: 6, label: "SUPPLIES", icon: <GiKnifeFork /> },
  { id: 7, label: "FLOWERS", icon: <MdLocalFlorist /> },
];

export const Category = memo(() => {
  return (
    <section className="container py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Our products.</h2>
        <button className="border border-py text-py px-4 py-2 rounded-lg cursor-pointer">
          View all (12)
        </button>
      </div>

      <div className="flex gap-3 ">
        {categories.map((category) => (
          <button
            key={category.id}
            className="flex items-center gap-2 border border-gray-200 py-6 px-5 rounded-lg text-gray-800 hover:border-[#359740] hover:text-[#359740] transition cursor-pointer"
          >
            <span className="text-py text-lg">{category.icon}</span>
            <span className="text-sm font-medium">{category.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
});
