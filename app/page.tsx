import React from 'react'
import Image from 'next/image'
import NumberSelector from './components/NumberSelector'
import ConfirmButton from './components/ConfirmButton'

const page = () => {
  return (
    <main className='p-2 md:p-4 max-w-lg md:max-w-2xl lg:max-w-5xl xl:max-w-6xl mx-auto space-y-6 lg:space-y-12'>

      <div className='w-full h-full flex items-center justify-center lg:pt-6 xl:pt-12'>
        <Image
          src="/dmgmcm_logo.png"
          alt="coconut"
          width={1300}
          height={500}
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 80vw, 1300px"
          className='h-auto w-full max-w-325'
        />
      </div>

      <div className="flex justify-center items-center sm:items-start gap-4 flex-col sm:flex-row ">
        <div className='flex flex-col lg:ml-14 gap-4 w-4/5 sm:w-1/2 '>
          <h1 className='futura-round text-3xl xl:text-5xl'>COCONUTS FOR ALL!</h1>
          <p className='fugaz-one text-sm md:text-lg xl:text-2xl lg:mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi tempora hic repellendus accusamus, odio voluptatem! In qui culpa quidem recusandae animi sit quibusdam laborum nihil. Sed expedita laboriosam tempore velit. Voluptatum facere, autem natus ipsa quibusdam doloremque! Nobis fugit quidem doloribus </p>
          <p className='fugaz-one text-sm md:text-lg xl:text-2xl lg:mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi tempora hic repellendus accusamus, odio voluptatem! In qui culpa quidem recusandae animi sit quibusdam laborum nihil. Sed expedita laboriosam tempore velit. Voluptatum facere, autem natus ipsa quibusdam doloremque! Nobis fugit quidem doloribus Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi tempora hic repellendus accusamus</p>
        </div>

        <div className="flex flex-col w-4/5 sm:w-1/2 items-center justify-center">
          <Image
            src="/certificate_placeholder.png"
            alt="certificate placeholder"
            width={400}
            height={400}
            sizes="(max-width: 768px) 70vw, 400px"
            className='h-auto w-full max-w-100'
          />
          <div className='w-full h-full mt-4 flex items-center justify-center'>
            <NumberSelector />
          </div>
          <div className='-mt-8 flex flex-col z-1 gap-8 justify-center items-center'>
            <h1 className='futura-round text-2xl sm:text-4xl'>0.8 ETH</h1>
            <ConfirmButton />
          </div>


        </div>
      </div>


    </main>
  )
}
export default page
