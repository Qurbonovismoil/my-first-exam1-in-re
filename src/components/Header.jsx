import React from "react";
import Logo from "../assets/INNOMA.VC.png";
import Button from "./Button.jsx";
import BgImage from "../assets/uae-4-2048x1367 2.png";
import BlBtutton from "../components/BlButton.jsx"

function Header() {
  return (
    <header
      className="w-full h-[100vh] flex flex-col gap-10 p-10 bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(#00000090, #00000090), url(${BgImage})`,
      }}
    >
      <nav className="w-full flex   justify-center items-center  sm:gap-50 gap-10">
  <img src={Logo} alt="" />
  <ul className="hidden  sm:flex gap-20  text-white">
  <li>Кто мы?</li>
  <li>Услуги</li>
  <li>Акселератор</li>
  <li>Новости</li>
</ul> 
  <Button text="Войти" />
</nav>
      <section className="sm:w-[650px] w-[200px] text-white relative top-[10%] left-[0%]">
        <h1 className="sm:text-[46px] text-[20px] font-medium  ">Запустите технологический <p className="bg-[#07AF91]">IT-бизнес на международных</p> рынках</h1>
        <p className="sm:text-[34px] text-[16px]">Открыт набор заявок на акселератор</p>
        <BlBtutton text="Подать заявку"/>
      </section>
    </header>
  );
}
export default Header;
