import React from "react";
import Button from "./Button.jsx";
import Vector1 from "../assets/Vector.png";
import Vector2 from "../assets/Vector (1) copy.png";
import Vector3 from "../assets/Vector copy.png";
import Skrin from "../assets/Снимок экрана 2022-11-14 в 5.45 1.png"
import Grupe841 from "../assets/Group 841.png"
import Image1 from "../assets/IMG_6197 2.png"
import Image2 from "../assets/test23444 1.png"
import Image3 from "../assets/test233 1.png"
import Image4 from "../assets/Снимок экрана 2022-09-02 в 1.56 1.png"
import Image5 from "../assets/IMG_6198 2.png"

function Section5() {
  return (
    <main className="w-full flex flex-col justify-center items-center gap-10">
      <section className="w-full flex flex-col gap-10 p-10 justify-center items-center">
        <h1 className="text-[36px] text-[#1178B2] font-bold relative right-120">
          Для кого мы?
        </h1>

        <div className="w-[1200px] grid grid-cols-3 gap-10">
          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">01</h1>
            <p className="text-[20px]">Документы по продукту</p>
            <span className="text-[16px] text-center">
              Бизнес план, отчет по анализу рынка, маркетинговый план, unit
              экономика, список гипотез, проект MVP
            </span>
          </article>

          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">02</h1>
            <p className="text-[20px]">Обратная связь от рынка</p>
            <span className="text-[16px] text-center">
              Проведение исследования целевой аудитории позволит сформировать
              Product market fit
            </span>
          </article>

          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">03</h1>
            <p className="text-[20px]">Продвижение продукта</p>
            <span className="text-[16px] text-center">
              Продвижение продукта через аналитические системы партнеров
            </span>
          </article>

          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">04</h1>
            <span className="text-[16px] text-center">
              Подписка на аналитические отчеты по международным рынкам
              высокотехнологичных сфер
            </span>
          </article>

          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">05</h1>
            <p className="text-[20px]">Подписка на отчеты</p>
            <span className="text-[16px] text-center">
              Подписка на аналитические отчеты по международным рынкам
              высокотехнологичных сфер
            </span>
          </article>

          <article className="h-[350px] flex flex-col justify-center items-center p-10 gap-5 shadow-2xl">
            <h1 className="text-[#1178B280] text-[60px] font-bold">06</h1>
            <p className="text-[20px]">Подписка на отчеты</p>
            <span className="text-[16px] text-center">
              Подписка на аналитические отчеты по международным рынкам
              высокотехнологичных сфер
            </span>
          </article>
        </div>
      </section>
      <section className="w-full flex flex-col gap-10 p-10 items-center">
        <h1 className="text-[36px] text-[#1178B2] font-bold w-[1200px]">
          Стоимость
        </h1>

        <div className="w-[1200px] grid grid-cols-3 gap-10">
          <article className="bg-white rounded-xl shadow-xl p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-5 justify-center items-center">
              <img src={Vector1} alt="" className="w-[70px]" />
              <h2 className="text-[18px] text-center w-[250px] font-semibold">
                Анализ международных рынков
              </h2>
            </div>

            <div className="border-t pt-4 flex flex-col gap-2">
              <p className="font-semibold">Что входит в отчет?</p>
              <ul className="text-[14px] flex flex-col gap-1">
                <li>1. Анализ конкурентов</li>
                <li>2. Анализ инвесторов</li>
                <li>3. Размеры рынка (TAM,SAM,SOM)</li>
                <li>4. Анализ СМИ</li>
                <li>5. Анализ запросов в сети интернет</li>
              </ul>
            </div>

            <div className="border-t pt-4 flex justify-between text-[14px]">
              <span>Готовность</span>
              <span>7 раб. дней</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Язык</span>
              <span>рус. / англ.</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Стоимость</span>
              <span className="text-[#1178B2] font-semibold">$1 000</span>
            </div>

            <Button text="Оставить заявку" />
          </article>

          <article className="bg-white rounded-xl shadow-xl p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-5 justify-center items-center">
              <img src={Vector2} alt="" className="w-[70px]" />
              <h2 className="text-[18px] text-center w-[200px] font-semibold">
                Упаковка стартапа под локальные рынки
              </h2>
            </div>

            <div className="border-t pt-4 flex flex-col gap-2">
              <p className="font-semibold">Что входит в услугу?</p>
              <ul className="text-[14px] flex flex-col gap-1">
                <li>1. Анализ локальных рынков</li>
                <li>2. Бизнес план</li>
                <li>3. Питч презентация</li>
                <li>4. Финансовый план</li>
                <li>5. Расчет unit экономики</li>
                <li>6. Проведение каст дева</li>
              </ul>
            </div>

            <div className="border-t pt-4 flex justify-between text-[14px]">
              <span>Готовность</span>
              <span>7 раб. дней</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Язык</span>
              <span>рус. / англ.</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Стоимость</span>
              <span className="text-[#1178B2] font-semibold">$1 000</span>
            </div>

            <Button text="Оставить заявку" />
          </article>

          <article className="bg-white rounded-xl shadow-xl p-8 flex flex-col gap-6">
            <div className="flex flex-col justify-center items-center gap-5">
              <img src={Vector3} alt="" className="w-[70px]" />
              <h2 className="text-[18px] w-[200px] text-center font-semibold">
                Акселератор вашего бизнеса
              </h2>
            </div>

            <div className="border-t pt-4 flex flex-col gap-2">
              <p className="font-semibold">Что входит в акселератор?</p>
              <ul className="text-[14px] flex flex-col gap-1">
                <li>1. Онлайн доступ к курсам</li>
                <li>2. Документы для бизнеса</li>
                <li>3. Питч презентация</li>
                <li>4. Демо день</li>
                <li>5. Продвижение по результатам</li>
              </ul>
            </div>

            <div className="border-t pt-4 flex justify-between text-[14px]">
              <span>Готовность</span>
              <span>7 раб. дней</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Язык</span>
              <span>рус. / англ.</span>
            </div>

            <div className="flex justify-between text-[14px]">
              <span>Стоимость</span>
              <span className="text-[#1178B2] font-semibold">$1 000</span>
            </div>

            <Button text="Оставить заявку" />
          </article>
        </div>
      </section>
      ;
      <section className="w-[1216px] h-[484px] flex justify-between items-center">
        <div className="w-[550px] h-full">
            <img src={Skrin} alt="" />
        </div>
        <div className="w-[550px] flex flex-col gap-6">
          <h1 className="text-[36px] font-bold text-[#1178B2]">Кто мы?</h1>
          <p className="text-[#6D6D6D]">
            <span className="font-bold text-[#1178B2]">INNOMA.VC</span> —
            Международное аналитическое агентство по запуску IT бизнеса на
            локальных рынках регионов Азии, Ближнего Востока, Латинской Америки,
            Африки.
          </p>
          <p className="text-[#6D6D6D]">
            Наша команда состоит из профессионалов своего дела и основной нашей
            целью является помощь IT компаниям получить необходимые знания и
            пакеты документов, чтобы успешно запустить свой продукт на
            международных рынках.
          </p>
        </div>
      </section>
      <section className="w-[1216px] h-[300px] shadow-2xl rounded-xl flex items-center justify-center gap-20 p-20">
        <div className="w-[250px] h-[250px]">
            <img src={Grupe841} alt="" />
        </div>
        <div className="w-[600px] flex flex-col gap-4">
          <p className="text-[#6D6D6D] text-[17px]">
            Всем привет! Меня зовут Роман. Последние 6 лет я являюсь частью
            инновационной экосистемы СНГ, прошел путь от проектного менеджера до
            руководителя продукта по автоматизированному скорингу и скорингу
            стартапов. За 6 лет работы я увидел множество ошибок и отсутствия
            ориентации акселерационных программ под запросы стартапов. Все
            акселераторы выполнялись ради акселераторов и выполнения KPI.
          </p>
          <p className="text-[#6D6D6D] font-semibold">Роман Гайн</p>
          <p className="text-[#9A9A9A] text-[14px]">Основатель INNOMA.VC</p>
        </div>
      </section>
      <div  className="flex justify-center gap-3 p-10 w-full">
        <img src={Image1} alt="" />
        <img src={Image2} alt="" />
        <img src={Image3} alt="" />
        <img src={Image4} alt="" />
        <img src={Image5} alt="" />
      </div>
    </main>
  );
}

export default Section5;
