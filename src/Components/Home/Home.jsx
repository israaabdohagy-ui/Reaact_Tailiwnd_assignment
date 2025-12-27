import React from "react";
import avatar from "../../assets/avataaars.svg";
import style from "../Home/Home.module.css";
import StarDivider from "../StarDivider/StarDivider";

export default function Home() {
  return (
    <div
      className={"bg-[#1abc9c] min-h-[85vh] flex  content-center justify-center items-center text-white" }
    >
      <div className="text-center px-3">
        <img
          src={avatar}
          alt="avatar"
          className="mb-3 rounded-full object-cover mx-auto"
        />

        <div className="pt-4 text-white">
          <h2 className="uppercase mb-3 text-4xl font-extrabold">
            start Framework
          </h2>
          <StarDivider />
        </div>

        <div className="mt-2">
          Graphic Artist - Web Designer - Illustrator
        </div>
      </div>
    </div>
  );
}
