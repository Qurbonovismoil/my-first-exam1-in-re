import React from "react";
import Button from "./Button.jsx";

function Props1({title, text, img, style }) {
  return (
    <aside style={style} className="w-[1200px] w-full flex justify-center items-center gap-10">
        <div className="w-[650px] ">
            <h1 className="pb-5 text-[24px] text-[#1178B2]">{title}</h1>
            <p className="text-[20px] pb-5 ">{text}</p>
            <Button text="Узнать подробнее"/>
        </div>
        <img src={img} alt="" />

    </aside>
  );
}
export default Props1;
