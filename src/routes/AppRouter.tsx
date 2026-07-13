import { BrowserRouter, Route, Routes } from "react-router"
import { Landing } from '../componets/screens/Landing/Landing'
import { Header } from "../componets/ui/Header/Header"
import { Footer } from "../componets/ui/Footer/Footer"
import { Precios } from "../componets/screens/Precios/Precios"
import { Contacto } from "../componets/screens/Contacto/Contacto"
import { Trabajos } from "../componets/screens/Trabajos/Trabajos"
import { PreguntasFrecuentes } from "../componets/screens/PreguntasFrecuentes/PreguntasFrecuentes"

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={
                    <Landing />
                } />
                <Route path="/contacto" element={
                    <Contacto />
                } />
                <Route path="/precios" element={
                    <Precios />
                } />
                <Route path="/trabajos" element={
                    <Trabajos />
                } />
                <Route path="/q&a" element={
                    <PreguntasFrecuentes />
                } />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}