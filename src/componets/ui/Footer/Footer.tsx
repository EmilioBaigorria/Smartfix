import { useNavigate } from "react-router"

export const Footer = () => {
    const navigate = useNavigate()
    return (
        <div className="flex flex-row justify-between p-1.5 bg-footer text-white pl-4 pr-4 pb-8 pt-4">
            <div className="flex flex-row gap-10">
                <div>
                    <img className="w-10 h-10" src="src/assets/logo vector.svg" />
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-2xl">Acceso Rapido</p>
                    <a className="hover:cursor-pointer" onClick={() => navigate("/")}>Inicio</a>
                    <a className="hover:cursor-pointer" onClick={() => navigate("/precios")}>Precios</a>
                    <a className="hover:cursor-pointer" onClick={() => navigate("/trabajos")}>Trabajos</a>
                    <a className="hover:cursor-pointer" onClick={() => navigate("/contacto")}>Contacto</a>
                    <a className="hover:cursor-pointer" onClick={()=>navigate("/q&a")}>Preguntas Frecuentes</a>
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-2xl">Contacto</p>
                    <p>Email de contacto</p>
                    <p>Numero de contacto</p>
                    <p>Direccion</p>
                </div>
            </div>
            <div>
                <p className="text-3xl">Redes</p>
                <div className="flex flex-row gap-1">
                    <a href="https://www.instagram.com" className="w-9 h-9 bg-base-100 rounded-full flex justify-center items-center">
                        <img className="w-6" src="/instagram-logo-white.svg" />
                    </a>
                    <a href="https://www.facebook.com" className="w-9 h-9 bg-base-100 rounded-full flex justify-center items-center">
                        <img className="w-6" src="/facebook-logo-white.svg" />
                    </a>
                    <a href="https://www.x.com" className="w-9 h-9 bg-base-100 rounded-full flex justify-center items-center">
                        <img className="w-6" src="/x_twitter_white.svg" />
                    </a>
                </div>
            </div>
        </div>
    )
}
