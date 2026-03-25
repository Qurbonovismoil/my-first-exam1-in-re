import React from 'react'
import Button from "./Button.jsx"
import Image1 from "../assets/Group 714.png"
import Image2 from "../assets/Group 713.png"
import Image3 from "../assets/Group 715.png"
import Image4 from "../assets/Group 716.png"
import Image5 from "../assets/Group 717.png"
import Image6 from "../assets/Group 718.png"
import BgColor from "../assets/Rectangle 1971.png"


   function Section4(){
  return (
    <section className='w-full flex gap-5 p-10 justify-center items-center h-[500px] '   style={{ backgroundImage: `url(${BgColor})` }} >
<aside className='w-[550px] flex flex-col gap-5'>
    <h1 className='text-[40px] text-white font-bold'>Попадите на радары инвесторов и партнеров</h1>
    <p className='text-[18px] text-white'>В результате прохождения обучения мы создадим профили вашей компании на всех международных скаутинговых площадках</p>
    <Button text="Записаться в акселератор"/>
</aside>
<div className='grid  gap-2 grid-cols-2 w-[400px]'>
  <img src={Image1} alt="" />
  <img src={Image2} alt="" />
  <img src={Image3} alt="" />
  <img src={Image4} alt="" />
  <img src={Image5} alt="" />
  <img src={Image6} alt="" />
</div>
    </section>

  )
}
export default Section4