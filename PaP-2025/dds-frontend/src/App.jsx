import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import {Inicio} from "./components/Inicio";
import {Categorias} from './components/Categorias';
import {Menu} from "./components/Menu";
import { Footer } from "./components/Footer";
import { ModalDialog } from "./components/ModalDialog";
import { Usuarios } from "./components/Usuarios";
import { RequireAuth } from "./components/RequiereAuth";
import { Login } from "./components/login/Login";
import { Articulos } from "./components/articulos/Articulos";

function App() {
  return (
    <>
      <BrowserRouter>
        <ModalDialog/>
        <Menu/>
        <div className="divBody">
          <Routes>
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/categorias" element={<Categorias/>}/>
            <Route path="/articulos" element={<Articulos/>}/>
            <Route
              path="/usuarios"
              element={
                <RequireAuth>
                  <Usuarios />
                </RequireAuth>
              }
            />
            <Route path="/Login/:componentFrom" element={<Login />} />
            <Route
              path="*"
              element={<Navigate to="/inicio" replace />} />
          </Routes>
        </div>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;