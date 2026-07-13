import React from 'react'

export const PreguntasFrecuentes = () => {
    return (
        <div className="w-full h-fit min-h-screen font-inter flex flex-col items-center overflow-auto gap-5">
            <div tabIndex={0} className="w-6/12 collapse bg-gray-600 border-base-300 border">
                <div className="collapse-title font-semibold">¿En que areas operan?</div>
                <div className="collapse-content text-sm">
                    Operamos en las areas de Guamayen, Mendoza Ciudad y San Martin.
                </div>
            </div>
            <div tabIndex={0} className="w-6/12 collapse bg-gray-600 border-base-300 border">
                <div className="collapse-title font-semibold">¿Como puedo abonar?</div>
                <div className="collapse-content text-sm">
                    Aceptamos pagos por transferencia o en efectivo.
                </div>
            </div>
            <div tabIndex={0} className="w-6/12 collapse bg-gray-600 border-base-300 border">
                <div className="collapse-title font-semibold">¿Cuando debo abonar el pago?</div>
                <div className="collapse-content text-sm">
                    El pago de abona una vez se termine trabajo cuando se debuelva el equipo.
                </div>
            </div>
            <div tabIndex={0} className="w-6/12 collapse bg-gray-600 border-base-300 border">
                <div className="collapse-title font-semibold">¿Cuanto tardan en completar un trabajo?</div>
                <div className="collapse-content text-sm">
                    Depende de la complejidad del servicio y cuantos trabajos estemos realizando en un momento en particular, limpiezas tardan de dos a tres dias mientras que instalacion de componentes pueden tardar hasta 4 dias.
                </div>
            </div>
        </div>
    )
}
