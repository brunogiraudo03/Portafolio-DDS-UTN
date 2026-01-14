import React from "react";
import { Navigate } from "react-router-dom";
import AuthService from "../services/auth.service";

function RequireAuth({ children }) {
    let usuarioLogueado = AuthService.getUsuarioLogueado();
    
    //verifica la autenticacion
    if (!usuarioLogueado) {
        return <Navigate to={"/Login" + children.type.NombreComponenteNoOfuscado}/>
    }

    return children;
}

export { RequireAuth };