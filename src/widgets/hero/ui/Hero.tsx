import { memo } from "react";
import { FaFire } from "react-icons/fa";
import hero from "@/shared/assets/hero.png";

export const Hero = memo(() => {
  return (
    <div className="container flex gap-19 py-12 rounded-3xl mt-8 bg-[#EAF1EB]">
      <div className="max-w-[750px] pl-17">
        <div>
          <h1 className="font-lexend font-semibold text-5xl tracking-tight">
            SEEDRA Basil Seeds for Indoor and Outdoor Planting
          </h1>
          <p className="text-[#1F2533] leading-7 mt-3">
            Be sure of our quality - the freshest batches of this season.
            Non-GMO, Heirloom - our seeds were tested and have the best
            germination ratings. Your easy growing experience is our guarantee
          </p>
        </div>
        <div className="flex items-center gap-6">
          <FaFire color="#E55C5C" size={35} />
          <strong className="text-[42px]">$12.56</strong>
          <span className="text-[22px] text-[#70737C] line-through">$15.56</span>
        </div>
        <div className="flex gap-3 mt-[25px]">
          <button className="py-[11px] px-[33px] text-[#359740] rounded-[8px] bg-white hover:text-white hover:bg-[#359740] duration-500">Add to card</button>
          <button className="py-[11px] px-[33px] text-[#359740] rounded-[8px] bg-white hover:text-white hover:bg-[#359740] duration-500">Discover</button>
        </div>
      </div>

      <div>
        <img src={hero} alt="" />
      </div>
    </div>
  );
});
