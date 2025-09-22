import { memo } from "react";
import logo from "@/shared/assets/Frame.svg";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebook, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

export const Header = memo(() => {
  return (
    <div className="border-b border-b-[#CFCFCF40] h-18 flex">
      <div className="flex items-center font-lexend container gap-14 ">
        <div>
          <Link to={"/"}>
            <img src={logo} alt="" />
          </Link>
        </div>
        <ul className="flex gap-8">
          <li>
            <Link to={"/products"}>ALL PRODUCTS</Link>
          </li>
          <li>
            <Link to={"/about"}>ABOUT SEEDRA</Link>
          </li>
          <li>
            <Link to={"/blog"}>OUR BLOG</Link>
          </li>
          <li>
            <Link to={"/contact"}>CONTACTS</Link>
          </li>
        </ul>

        <div className="flex gap-2">
          <div className="flex items-center gap-2">
            <AiFillInstagram color="#70737C" size={29} />
            <FaFacebook color="#70737C" size={25} />
          </div>

          <div>
            <input
              className="p-2 w-min-[75px] rounded-[20px] border border-[#EFEFEF]"
              placeholder="Search"
              type="text"
            />
          </div>

          <div className="flex items-center gap-2">
            <FaRegHeart color="#359740" size={22} />
            <IoCartOutline color="#359740" size={25} />
          </div>
        </div>
      </div>
    </div>
  );
});
