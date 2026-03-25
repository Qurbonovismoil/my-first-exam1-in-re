import React from "react";
import Group from "../assets/Group 667.png";
import Group1 from "../assets/Group 1017 copy.png";
import Button from "./BlButton"

function Section3() {
  return (
    <section className="w-full flex flex-col gap-5 justify-center p-20 items-center">
      <h1 className="text-[#1178B2] text-[36px] font-bold w-[1200px]">
        Программа акселератора
      </h1>
      <div className="w-[1200px] flex gap-2 flex-col">
        <div className="w-full flex flex-col justify-between gap-1">
          <div className="w-full p-2 flex justify-between items-center border-2">
            {" "}
            <p>
              <p className="text-[#2A79C2]">Модуль 1</p> Тенденции и тренды
              современного мира
            </p>
            <img src={Group} alt="" />
          </div>
          <p className="w-full p-2 border-2 text-[#555555]">
            Тема 1. Куда движутся IT тренды? Аналитика Gartner, разбор отчетов
            консалтинговых компаний
          </p>
          <p className="w-full p-2 border-2 text-[#555555]">
            Тема 2. Рынки Ближнего Востока, Азии, Латинской АмерикиТема
          </p>
          <p className="w-full p-2 border-2 text-[#555555]">
            {" "}
            3. Что такое внутренние и внешние инновации? Как искать
            инновационные идеи?
          </p>
          <p className="w-full p-2 border-2 text-[#555555]">
            9 видео роликов, вебинар с приглашенным экспертом
          </p>
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 2{" "}
            <p className="text-[#000000] font-normal">
              Стартап подход к созданию международного IT продукта
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 3{" "}
            <p className="text-[#000000] font-normal">
              Бизнес моделирование и поиск Product Market Fit
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 4{" "}
            <p className="text-[#000000] font-normal">
              Определение рынка, поиск и исследование Целевой аудитории
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 5{" "}
            <p className="text-[#000000] font-normal">
              Что такое MVP и почему это важно
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 6{" "}
            <p className="text-[#000000] font-normal">
              Unit экономика и финансовое моделирование
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 7{" "}
            <p className="text-[#000000] font-normal">
              Что такое дорожная карта продукта?
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 8{" "}
            <p className="text-[#000000] font-normal">
              Документы дя международных инвесторов
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center justify-between border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Модуль 9{" "}
            <p className="text-[#000000] font-normal">
              Открытие юридического лица. Возможности для стартапов
            </p>
          </p>
          <img src={Group1} alt="" />
        </div>
        <div className="w-full flex items-center border-2 p-2">
          <p className="text-[20px] flex gap-3  text-[#2A79C2] font-bold">
            Демо день {" "}
          </p>
        </div>
      </div>
      <Button text="Получить полную программу"/>
    </section>
  );
}
export default Section3;
