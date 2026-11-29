import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { FaArrowDown } from "react-icons/fa6";

const App = () => {

  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.easeInOut",
      transformOrigin: "50% 50%",
    })
      .to('.vi-mask-group', {
        scale: 10,
        duration: 2,
        delay: -1.8,
        ease: 'Expo.easeInOut',
        transformOrigin: "50%,50%",
        opacity: 0,
        onUpdate: function () {
          if (this.progress() >= .9) {
            const svg = document.querySelector('.svg')
            if (svg) {
              svg.remove();
              setShowContent(true);
              this.kill();
            }
          }
        },
      })

  });

  return (
    <>
      <div className='svg flex items-center justify-center fixed top-0 left-0 z-10 w-full h-screen overflow-hidden bg-black'>
        <svg viewBox='0 0 800 600' width='100%' height='100%' preserveAspectRatio='xMidYMid slice'>
          <defs>
            <mask id='viMask'>
              <rect width='800' height='600' fill='black' />
              <g className='vi-mask-group'>
                <text
                  x='400'
                  y='300'
                  fontSize='250'
                  textAnchor='middle'
                  fill='white'
                  dominantBaseline='middle'
                  fontFamily='Arial Black'
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href='./bg.png'
            x='0'
            y='0'
            width='800'
            height='600'
            preserveAspectRatio='xMidYMid slice'
            mask='url(#viMask)'
          />

        </svg>

      </div >

      {showContent &&
        <div className='main w-full'>
          <div className='landing w-full h-screen bg-black'>
            <div className='navbar absolute top-0 left-0 z-10 bg px-10 py-8  w-full'>
              <div className='logo flex gap-7 items-center'>
                <div className='lines flex flex-col gap-1'>
                  <div className='lines w-11 h-1.5 bg-white'></div>
                  <div className='lines w-7 h-1.5 bg-white'></div>
                  <div className='lines w-4.5 h-1.5 bg-white'></div>
                </div>
                <h3 className='text-4xl -mt-2.75 leading-none text-white'>Rockstar</h3>
              </div>
            </div>


            <div className='image relative w-full h-screen overflow-hidden '>
              <img className='absolute top-0 left-0 w-full h-full object-cover' src="./sky.png" alt="" />
              <img className='absolute top-0 left-0 w-full h-full object-cover' src="./bg.png" alt="" />
              
              <div className='text text-white flex flex-col  gap-2 absolute top-20 left-1/2 -translate-x-1/2'>
                <h1 className='text-9xl  leading-none -ml-28' >grand</h1>
                <h1 className='text-9xl leading-none  ml-22' >theft</h1>
                <h1 className='text-9xl  leading-none -ml-29' >auto</h1>
              </div>

              <img className='absolute -bottom-2/4 left-1/2 -translate-x-1/2 scale-[0.6]' src="./girlbg.png2.png" alt="" />
            </div>

            <div className='btmbar px-10 py-10 w-full bg-linear-to-t from-black to-transparent absolute bottom-0 left-0'>
              <div className='flex gap-6 items-center text-white'>
                <FaArrowDown size={19} />
                <h3 className='font-mono text-xl'>Scroll Down</h3>
              </div>
              <img className='absolute h-13.75 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' src="./ps5.png" alt="" />
            </div>
          </div>

        </div>}

    </>
  )
}

export default App
