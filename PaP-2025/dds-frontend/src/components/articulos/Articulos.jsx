import React, { useEffect, useState } from "react";
import moment from "moment";
import ArticulosBuscar from "./ArticulosBuscar";
import ArticulosListados from "./ArticulosListados";
import ArticulosRegistro from "./ArticulosRegistro";
import { articulosService } from "../../services/articulos.service";
import { categoriasService } from "../../services/categorias.service";
import modalDialogService from "../../services/modalDialog.service";
//import { categoriasMockService as categoriasService } from "../../service/categorais-mock.service";

function Articulos() {
    const TituloAccionABMC = {
        A: "(Agregar)",
        B: "(Eliminar)",
        M: "(Modificar)",
        C: "(Consultar)",
        L: "(Listado)",
    };
    const [AccionABMC, setAccionABMC] = useState("L");
    const [Nombre, setNombre] = useState("");
    const [Activo, setActivo] = useState("");
    const [Items, setItems] = useState(null);
    const [Item, setItem] = useState(null);
    const [RegistrosTotal, setRegistrosTotal] = useState(0);
    const [Pagina, setPagina] = useState(1);
    const [Paginas, setPaginas] = useState([]);
    const [Categorias, setCategorias] = useState(null);
    const [Error, setError] = useState(null); // Nuevo estado para errores

    useEffect(() => {
        async function BuscarCategorias() {
            try {
                let data = await categoriasService.Buscar();
                setCategorias(data);
            } catch (err) {
                setError("Error al cargar categorías: " + (err?.message || err?.toString() || "Error desconocido"));
            }
        }
        BuscarCategorias();
    }, []);

    async function Buscar(_pagina) {
        if (_pagina && _pagina !== Pagina) {
            setPagina(_pagina);
        }
        // OJO Pagina (y cualquier estado...) se actualiza para el proximo render, para buscar usamos el parametro _pagina
        else {
            _pagina = Pagina;
        }

        modalDialogService.BloquearPantalla(true);
        try {
            const data = await articulosService.Buscar(Nombre, Activo, _pagina);
            setItems(data.Items);
            setRegistrosTotal(data.RegistrosTotal);

            //generar array de las páginas para mostrar en select del paginador
            const arrPaginas = [];
            for (let i = 1; i <= Math.ceil(data.RegistrosTotal / 10); i++) {
                arrPaginas.push(i);
            }
            setPaginas(arrPaginas);
            setError(null); // Limpiar error si todo sale bien
        } catch (err) {
            setError("Error al buscar artículos: " + (err?.message || err?.toString() || "Error desconocido"));
            setItems([]);
            setRegistrosTotal(0);
            setPaginas([]);
        } finally {
            modalDialogService.BloquearPantalla(false); // Liberar pantalla SIEMPRE
        }
    }

    async function BuscarPorId(item, accionesABMC) {
        const data = await articulosService.BuscarPorId(item);
        setItem(data);
        setAccionABMC(AccionABMC);
    }

    function Consultar(item) {
        BuscarPorId(item, "C");
    }
    function Modificar(item) {
        if (!item.Activo) {
            modalDialogService.Alert("No puede modificarse un registro Inactivo.");
            return;
        }
        BuscarPorId(item, "M");
    }

    async function Agregar() {
        setAccionABMC("A");
        setItem({
            IdArticulo: 0,
            Nombre: '',
            Precio: '',
            Stock: '',
            CodigoDeBarra: '',
            IdCategoria: '',
            FechaAlta: moment(new Date()).format("YYYY-MM-DD"),
            Activo: true,
        });
        modalDialogService.Alert("Preparando el Alta...");
    }

    function Imprimir() {
        window.print()
    }

    async function ActivarDesactivar(item) {
        modalDialogService.Confirm(
            "Estas seguro que quiere " + 
            (item.Activo ? "desactivar" : "activar") + 
            " el registro?",
            undefined,
            undefined,
            undefined,
            async () => {
                await articulosService.ActivarDesactivar(item);
                await Buscar();
            }
        );
    }

    async function Grabar(item) {
        // agregar o modificar
        try {
            await articulosService.Grabar(item);
        } catch (error) {
            modalDialogService.Alert(error?.response?.data?.message ?? errpr.toString());
            return;
        }
        await Buscar();
        Volver();

        setTimeout(() => {
            modalDialogService.Alert("Registro " + (AccionABMC === "A" ? "agregado" : "modificado") + " correctamente.");
        }, 0);
    }

    function Volver() {
        setAccionABMC("L");
    }

    return (
        <div>
            <div className="tituloPagina">
                Articulos <small>{TituloAccionABMC[AccionABMC]}</small>
            </div>

            {Error && (
                <div className="alert alert-danger mensajesAlert">
                    <i className="fa fa-exclamation-sign"></i> {Error}
                </div>
            )}

            { AccionABMC === "L" && <ArticulosBuscar 
                    Nombre={Nombre}
                    setNombre={setNombre}
                    Activo={Activo}
                    setActivo={setActivo}
                    Buscar={Buscar}
                    Agregar={Agregar} // <--- pasar la función Agregar
                />
            }
            {/* Tabla de resutados de busqueda y Paginador */}
            {AccionABMC === "L" && Items?.length > 0 &&
                <ArticulosListados
                    {...{
                        Items,
                        Consultar,
                        Modificar,
                        ActivarDesactivar,
                        Imprimir,
                        Pagina,
                        RegistrosTotal,
                        Paginas,
                        Buscar,
                    }}
                />
            }
            {AccionABMC === "L" &&Items?.length === 0 &&
                <div className="alert alert-info mensajesAlert">
                    <i className="fa fa-exclamation-sign"></i>
                    No se encontraron registros...
                </div>
            }

            {/* Formulario de alta/modificacion/consulta */}
            {AccionABMC !== "L" &&
                <ArticulosRegistro
                    {...{ AccionABMC, Categorias, Item, Grabar, Volver }}
                />
            }
        </div>
    );
}

export { Articulos };