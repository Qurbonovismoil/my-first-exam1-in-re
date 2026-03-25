import React from "react";
import Avatar1 from "../Images/Ellipse 544.png";
import Avatar2 from "../Images/Ellipse 545.png";
import Avatar3 from "../Images/Ellipse 546.png";
import Avatar4 from "../Images/Ellipse 548.png";
import Logo1 from "../Images/Dealroom 1.png";
import Logo2 from "../Images/header-logo 1.png";
import Logo3 from "../Images/png-clipart-in5-tech-entrepreneurship-tecom-group-startup-company-technology-others-miscellaneous-text-removebg-preview 1.png";
import Logo4 from "../Images/Снимок экрана 2022-07-01 в 5.07 1.png";
import Logo5 from "../Images/Снимок экрана 2022-07-01 в 5.09 1.png";
import Logo6 from "../Images/Снимок экрана 2022-09-08 в 1.50.png";
import Logo7 from "../Images/Снимок экрана 2022-11-19 в 7.52.png";
import Logo8 from "../Images/Снимок экрана 2022-11-19 в 7.54.png";
import Button from "./BlButton";
import BgImage from "../Images/Rectangle 1992.png";
import Image1 from "../Images/иллюстрация-вектора-карты-в-регионе-mena-eps-167723480 1.png";
import Image2 from "../Images/434ba4f5a20d0c361d4ae733771006a7 1.png";
import Image3 from "../Images/Снимок экрана 2022-11-15 в 1.13 1.png";

function Section6() {
  const data = [
    {
      id: 1,
      Avatar: Avatar1,
      name: "Юрий Ким",
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
    },
    {
      id: 2,
      Avatar: Avatar2,
      name: "Эшли Абрамс",
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
    },
    {
      id: 3,
      Avatar: Avatar3,
      name: "Фатими Юсуф",
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
    },
    {
      id: 4,
      Avatar: Avatar4,
      name: "Майкл Донован",
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit",
    },
  ];

  return (
    <main className="flex w-full flex-col justify-self-auto items-center gap-10 p-20">
      <section className="w-full flex items-center flex-col gap-10">
        <h1 className="text-[#1178B2] text-[36px] font-bold">
          Эксперты и трекеры программы
        </h1>
        <div className="w-full flex flex-wrap justify-center items-start gap-10">
          {data.map((item) => (
            <article
              key={item.id}
              className="w-[240px] h-[400px] rounded-sm bg-[#F6F6F6] p-4 flex flex-col justify-center items-center gap-5"
            >
              <img src={item.Avatar} alt={item.name} className="rounded-full" />
              <h1 className="text-center font-bold">{item.name}</h1>
              <p className="text-center w-full">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <div>
        <h1 className="text-[#1178B2] text-[36px] font-bold">Наши партнеры</h1>
        <div className="grid grid-cols-4 gap-3 justify-center items-center">
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo1} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo2} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo3} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo4} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo5} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo6} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo7} alt="" />
          </div>
          <div className="w-[288px] h-[100px] rounded-xl flex justify-center items-center shadow-2xl">
            <img src={Logo8} alt="" />
          </div>
        </div>
      </div>
      <section
        className="w-full h-[450px] flex flex-col justify-center items-center gap-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${BgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-white text-[40px] text-center font-bold w-[900px]">
          Мы создаем международное сообщество экспертов и партнеров
        </h1>
        <p className="text-white text-center text-[20px] w-[800px]">
          Если вы или ваш бизнес может быть полезен IT командам при выходе на
          международные рынки, приглашем вас стать нашим партнером
        </p>
        <Button text="Стать партнером" />
      </section>
      <section className="w-full flex flex-col justify-center items-center  gap-10 p-10">
        <h1 className="flex w-full text-[36px] text-[#1178B2] font-bold">
          Мероприятия и события
        </h1>
        <div className="flex gap-10">
          <article className="w-[392px] h-[380px] flex flex-col shadow-2xl rounded-2xl justify-start items-center">
            <img src={Image1} alt="" />
            <div className="w-full p-10">
              <h1 className="font-bold">Новый отчет по MENA</h1>
              <p>
                Аналитический отчет по рынкам Ближнего Востока (инвесторы, объем
                раундов, ТОП сферы)
              </p>
            </div>
            <span className="w-full relative left-10 bottom-5">22.11.2022</span>
          </article>
          <article className="w-[392px] h-[380px] flex flex-col shadow-2xl rounded-2xl justify-start items-center">
            <img src={Image2} alt="" />
            <div className="w-full p-10">
              <h1 className="font-bold">
                Вебинар по особенностям рынков Ближнего Востока
              </h1>
              <p>Поговорим с экспертами рынков в формате дискуссии</p>
            </div>
            <span className="w-full relative left-10 bottom-5">22.11.2022</span>
          </article>
          <article className="w-[392px] h-[380px] flex flex-col shadow-2xl rounded-2xl justify-start items-center">
            <img src={Image3} alt="" />
            <div className="w-full p-10">
              <h1 className="font-bold">Вебинар</h1>
              <p>Поговорим с экспертами рынков в формате дискуссии</p>
            </div>
            <span className="w-full relative left-10 bottom-5">22.11.2022</span>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Section6;
