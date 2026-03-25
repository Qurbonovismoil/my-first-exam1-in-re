import React from "react";
import Button from "./BlButton.jsx";
import Imahe from "../assets/Ellipse 527.png"
import Imag1 from "../assets/Group 661.png"
import Nmber from "../assets/3.png"
import Vector1 from "../assets/Vector (1).png"
import Vector from "../assets/Vector.png"
import Groupe from "../assets/Group 839.png"

function Section2() {
  return (
    <section className="w-full flex flex-col gap-10 p-20">
      <h1 className="text-[36px] text-[#1178B2] font-bold">С какими рынками мы работаем?</h1>
      <div className="w-full flex justify-center  gap-10">
        <p className="text-[20px] bg-[#88BBD8] p-3 px-10 text-white rounded-sm">Ближний восток</p>
        <p className="text-[20px] bg-[#EEF1F4] p-3 px-10 text-[#484848] rounded-sm">Азия</p>
        <p className="text-[20px] bg-[#EEF1F4] p-3 px-10 text-[#484848] rounded-sm">Латинская Америка</p>
        <p className="text-[20px] bg-[#EEF1F4] p-3 px-10 text-[#484848] rounded-sm">Африка</p>
      </div>
      <div className="w-full flex justify-center gap-10 items-center">
        <aside className="w-[350px] flex flex-col gap-5">
          <h1 className="text-[35px] font-bold">Чем интересен <p className="text-[#07AF91]">Рынок MENA:</p></h1>
          <p className="text-[22px]">
            ОАЭ, Саудовская Аравия, Израиль, Оман, Бахрейн, Катар, Тунис, Йемен,
            Египет, Алжир
          </p>
          <Button text="Выйти"/>
          <div className="flex items-center justify-center gap-3">
            <img src={Imahe} alt="" />
            <div className="flex flex-col justify-center items-start">
                <h4 className="font-bold">Фатима </h4>
                <p>Менеджер по MENA</p>
            </div>
          </div>
        </aside>
        <aside className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
                <h4 className="text-[#1178B280] text-[30px] font-bold">5,5 Млрд</h4>
                <p className="text-[#10101080]">Инвестиции pre-seed, seed</p>
            </div>
            <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
                <h4 className="text-[#1178B280] text-[30px] font-bold">300</h4>
                <p className="text-[#10101080]">Акселераторов, инкубаторов</p>
            </div>
            <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
                <h4 className="text-[#1178B280] text-[30px] font-bold">73</h4>
                <p className="text-[#10101080]">Венчурных фонда</p>
            </div>
            <div className="flex flex-col gap-5 justify-center bg-[#1178B2] w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
                <img src={Imag1} alt="" />
                <p className="text-white">Инвестиции pre-seed, seed</p>
            </div>
        </aside>
      </div>
      <div className="flex w-full flex-col gap-5">
        <h1 className="text-[#1178B2] text-[36px]">Об акселераторе IT бизнеса</h1>
        <p className="text-[20px] w-[1000px] ">Программа акселератора расчитана на 8 недель интенсивного онлайн  курса с вебинарами приглашенных экспертов по международным рынкам, разборами ваших идей и проектов </p>
        <div className="flex justify-center gap-10 w-full">
            <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
    <img src={Nmber} alt="" />
    <p className="text-[20px]">Месяца обучения</p>
        </div>
        <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
    <img src={Vector} alt="" />
    <p className="text-[20px]">Приглашенные эксперты</p>
        </div>
        <div className="flex flex-col gap-5 justify-center w-[270px] h-[280px] rounded-sm shadow-2xl items-center">
    <img src={Vector1} alt="" />
    <p className="text-[20px]">Персональный менеджер</p>
        </div>
        </div>
      </div>
      <div className="w-full flex justify-center items-center gap-10 flex-col h-[600px] bg-[#0F0F0F]">
        <h1 className="text-white font-bold">Об акселерационной программе</h1>
        <iframe 
  className="aspect-video  max-w-[800px] relative bottom-4.5" 
  src="https://www.youtube.com/embed/9D5Yv1Q3pSg" 

></iframe>
      </div>
    </section>
  );
}
export default Section2;
