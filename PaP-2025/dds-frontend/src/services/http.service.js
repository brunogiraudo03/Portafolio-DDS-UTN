import axios from "axios";
import modalService from "./modalDialog.service";

const httpService = axios.create({
    headers: {
        "Content-Type": "application/json",
    },
});

httpService.interceptors.request.use(
    (request) => {
        modalService.BloquearPantalla(true);
        const accesToken = sessionStorage.getItem("accessToken");
        if (accesToken) {
            request.headers["Authorization"] = "Bearer " + accesToken;
    }
        return request;
    },
    (error) => {
        console.log("error en axios request", error);
        return Promise.reject(error);
    }
);

httpService.interceptors.response.use(
    (response) => {
        modalService.BloquearPantalla(false);
        return response;
    },
    (error) => {
        console.log("error en axios response", error);
        modalService.BloquearPantalla(false);

        if (error.response.status === 401) {
            // no autenticado
            error.message =  "Debe loguearse para acceder  a esta funcionalidad.";
        } else if (error.response.status === 403) {
            // no autorizado
            error.message = "Solo los jefes pueden acceder a esta sección.";
        } else {
            error.message = "Usuario no autorizado para acceder a esta funcionalidad.";
        }

        modalService.Alert(error.message);
        return Promise.reject(error);
        //return error
        //throw new Error(error?.response?.data?.message ?? 'Ocurrio un error');
    }
);

export default httpService;