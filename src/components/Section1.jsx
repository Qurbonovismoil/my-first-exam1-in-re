import React from "react";
import Props1 from "./Props1.jsx";
import Image from "../assets/kisspng-competitor-analysis-market-research-marketing-quan-5b102810d85456 1.png";
import Image1 from "../assets/rocket 1.png";
import Image2 from "../assets//startup 3.png";
import Button from "./BlButton.jsx";

function Section1() {
  return (
    <section className="sm:w-full sm:flex flex-col justify-center items-center gap-10 p-10 ">
      <Props1
        title="Аналитические исследования"
        text="Одним из наших ключевых направлений является анализ технологических трендов на международных рынках.
Мы проводим анализ на основе публичных исследований McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY,  Crunchbase, Dealroom, F6S, PitchBook а также агрегируем и анализируем данные из открытых международных источников патенты, медиа, научные публикации"
        img={Image}
      />
      <Props1
        style={{ flexDirection: "row-reverse" }}
        title="Онлайн акселератор для IT бизнеса"
        text="Онлайн программа аскелерации IT бизнеса позволит вашей команде открыть новые горизонты и возможности для бизнеса на глобальных рынках. В результате программы вы получите возможность презентовать свой проект для международных инвесторов и локальных партнеров"
        img={Image1}
      />
      <div className="w-[1200px] flex flex-col gap-10 p-10 ">
        <h1 className="text-[36px] text-[#1178B2] font-bold">Для кого мы?</h1>
        <div className="flex gap-10 justify-center">
          <article className="w-[400px] h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">01</h1>
            <p className="text-[20px]">IT проекты на стадии идеи</p>
            <span className="text-[16px] text-center">
              Для стартапов, которые планируют привлечь международные
              инвестиции, протестировать спрос и запустить продукт
            </span>
          </article>
          <article className="w-[400px] h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">02</h1>
            <p className="text-[20px]">Инновационный бизнес</p>
            <span className="text-[16px] text-center">
              Для уже работающего технологического бизнес, позволим найти новые
              международне рынки сбыта, масштабировать бизнес
            </span>
          </article>
          <article className="w-[400px] h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">03</h1>
            <p className="text-[20px]">Корпорации</p>
            <span className="text-[16px] text-center">
              Для уже работающего технологического бизнес, позволим найти новые
              международне рынки сбыта, масштабировать бизнес
            </span>
          </article>
        </div>
      </div>
      <div
        className="w-full h-[500px] flex flex-col justify-center items-center gap-5"
        style={{
           backgroundImage: `linear-gradient(#00000080, #00000080), url(${Image2})`,
          backgroundSize: "cover",
          backgroundPosition: "center", 
          
        }}
      >
        <h1 className="text-[40px] text-center w-[1000px] text-white font-bold bg-[#07AF91]">
          Научитесь исследовать иностранные рынки и откройте новые возможности
          для своего бизнеса
        </h1>
        <p className="text-[20px] text-white">
          Наша команда поможет вам изучить рынки Ближнего Востока, Азии,
          Латинской Америки и Африки
        </p>
        <Button text="Получить консультацию" />
      </div>
    </section>
  );
}
export default Section1;
