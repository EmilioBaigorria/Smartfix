import React from 'react'

export const Precios = () => {
  return (
    <div className="w-full h-fit min-h-screen font-inter">

      <ul className="list bg-base-100 rounded-box shadow-md">

        <li className="p-4 pb-2 text-4xl opacity-60 tracking-wide ">Precios por servicio</li>

        <li className="list-row ">
          <div>
            <div className='text-3xl'>Limpieza <p className='text-xs'>(Todas)</p></div>
            <div className="text-2xl uppercase font-semibold opacity-60">10.000 $</div>
          </div>
          <p className="flex flex-col list-col-wrap text-xl">
            Limpieza completa del dispositivo junto con cambio de pasta termica de ser aplicable.
            <a
              className='btn bg-white text-black w-fit text-xs' type="submit"
              href={`https://wa.me/5492612343488?text=Hola, quiero consultar por limpieza de dispositivo.`}>
              Consultar
              <img className='w-6 h-6' src='public/Digital_Glyph_Green_RGB_2026.svg' />
            </a>
          </p>
        </li>
        <li className="list-row ">
          <div>
            <div className='text-3xl'>Mantenimiento <p className='text-xs'>(Computadora de escritorio, Notebook)</p></div>
            <div className="text-2xl uppercase font-semibold opacity-60">Varieable</div>
          </div>
          <p className="flex flex-col list-col-wrap text-xl">
            Limpieza completa del dispositivo junto con cambio de pasta termica de ser aplicable.
            <a
              className='btn bg-white text-black w-fit text-xs' type="submit"
              href={`https://wa.me/5492612343488?text=Hola, quiero consultar por mantenimiento de dispositivo.`}>
              Consultar
              <img className='w-6 h-6' src='public/Digital_Glyph_Green_RGB_2026.svg' />
            </a>
          </p>
        </li>
        <li className="list-row ">
          <div>
            <div className='text-3xl'>Instalacion de componente <p className='text-xs'>(Computadora de escritorio, Notebook)</p></div>
            <div className="text-2xl uppercase font-semibold opacity-60">7.000 $</div>
          </div>
          <p className="flex flex-col list-col-wrap text-xl">
            Instalacion de procesadores, graficas, RAM, placa madre o ventiladores.
            <a
              className='btn bg-white text-black w-fit text-xs' type="submit"
              href={`https://wa.me/5492612343488?text=Hola, quiero consultar por instalacion de un componente.`}>
              Consultar
              <img className='w-6 h-6' src='public/Digital_Glyph_Green_RGB_2026.svg' />
            </a>
          </p>
        </li>
        <li className="list-row ">
          <div>
            <div className='text-3xl'>Instalacion de componente + Limpieza <p className='text-xs'>(Computadora de escritorio, Notebook)</p></div>
            <div className="text-2xl uppercase font-semibold opacity-60">16.000 $</div>
          </div>
          <p className="flex flex-col list-col-wrap text-xl">
            Instalacion de procesadores, graficas, RAM, placa madre o ventiladores junto con limpieza del dispositivo.
            <a
              className='btn bg-white text-black w-fit text-xs' type="submit"
              href={`https://wa.me/5492612343488?text=Hola, quiero consultar por instalacion de un componente junto con una limpieza de dispositivo.`}>
              Consultar
              <img className='w-6 h-6' src='public/Digital_Glyph_Green_RGB_2026.svg' />
            </a>
          </p>
        </li>

      </ul>
    </div>
  )
}
