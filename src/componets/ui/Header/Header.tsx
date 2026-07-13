import { useNavigate } from "react-router"

export const Header = () => {
    const navigate = useNavigate()

    return (
        <div className="navbar bg-light-header shadow-sm mb-2">
            <img src="/none" className="h-8 align-middle" />
            <div className="flex-1">
                <a className=" font-bold text-xl">SmartFix</a>
            </div>
            <div className="flex flex-row gap-5">
                <a className="btn w-fit btn-square btn-ghost hover:cursor-pointer text-lg p-2"
                    onClick={() => navigate("/precios")}>Precios
                </a>
                <a className="btn w-fit btn-square btn-ghost hover:cursor-pointer text-lg p-2"
                    onClick={() => navigate("/trabajos")}>Trabajos
                </a>
                <a className="btn w-fit btn-square btn-ghost hover:cursor-pointer text-lg p-2"
                    onClick={() => navigate("/contacto")}>Contacto
                </a>
                <a className="btn w-fit btn-square btn-ghost hover:cursor-pointer text-lg p-2"
                    onClick={() => navigate("/q&a")}>Preguntas Frecuentes
                </a>
            </div>
        </div>
    )
}
