import React from "react";
import Button from "./Button.jsx";
import BgColor from "../assets/Rectangle 1971.png";
import WathApp from "../Images/Group 665.png";
import Telegram from "../Images/Group 664.png";
import Footerbg from "../Images/uae-4-2048x1367 3.png";
import Logo from "../assets/INNOMA.VC.png";

function Footer() {
  return (
    <main className="w-full flex flex-col justify-center gap-1 items-center">
      <section
        className="w-full flex gap- p-10 justify-center items-center h-[400px] "
        style={{ backgroundImage: `url(${BgColor})` }}
      >
        <aside className="w-[540px] flex flex-col justify-between items-start h-[340px]">
          <div>
            <h1 className="text-white font-bold text-[36px]">
              Остались вопросы?
            </h1>
            <p className="text-white">
              Оставьте заявку и наша команда свяжется с вами
            </p>
          </div>
          <div>
            <p className="text-white">Или напишите нам:</p>
            <div className="w-full flex  gap-10">
              <div className="flex items-center justify-center">
                <img className="w-[50px] h-[50px]" src={Telegram} alt="" />
                <p className="text-white">Telegram</p>
              </div>
              <div className="flex items-center justify-center">
                <img className="w-[50px] h-[50px]" src={WathApp} alt="" />
                <p className="text-white">Whatsapp</p>
              </div>
            </div>
          </div>
        </aside>
        <aside className="w-[400px] p-6 bg-white rounded-lg shadow-lg flex flex-col gap-4">
          <input
            type="text"
            placeholder="Имя"
            className="border-b border-gray-300 focus:outline-none py-2"
          />
          <input
            type="email"
            placeholder="Почта"
            className="border-b border-gray-300 focus:outline-none py-2"
          />
          <div className="flex items-center border-b border-gray-300 py-2">
            <span className="text-gray-500 mr-2">🇦🇪 +971</span>
            <input
              type="tel"
              placeholder="Номер телефона"
              className="flex-1 focus:outline-none"
            />
          </div>
          <Button text="Оставить заявку" />
        </aside>
      </section>
      <section  
          className="w-full h-[150px] flex justify-center items-center gap-20"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${Footerbg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <img src={Logo} alt="" />
          <ul className="flex gap-5 text-white">
            <li>Кто мы?</li>
            <li>Услуги</li>
            <li>Акселератор</li>
            <li>Новости</li>
          </ul>
          <div className="w-[200px] text-white flex flex-col gap-5">
            <p className="text-[14px]">Dubai, Single Business Tower 1503, Business Bay</p>
            <p className="text-[14px]">Sales@innoma.vc</p>
          </div>
        </section>
    </main>
  );
}
export default Footer;
