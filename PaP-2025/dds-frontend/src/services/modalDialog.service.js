let ModalDialog_show = null;

const Alert = (
    _mensaje,
    _titulo = "Atencion",
    _boton1 = "Aceptar",
    _boton2 = "",
    _accionBoton1 = null,
    _accionBoton2 = null,
    _tipo = "info"
) => {
    if (ModalDialog_show)
        ModalDialog_show(
            _mensaje,
            _titulo,
            _boton1,
            _boton2,
            _accionBoton1,
            _accionBoton2,
            _tipo
        );
};

const Confirm = (
    _mensaje,
    _titulo = "Confirmacion",
    _boton1 = "Aceptar",
    _boton2 = "Cancelar",
    _accionBoton1 = null,
    _accionBoton2 = null,
    _tipo = "warning"
) => {
    if (ModalDialog_show)
        ModalDialog_show(
            _mensaje,
            _titulo,
            _boton1,
            _boton2,
            _accionBoton1,
            _accionBoton2,
            _tipo
        );
};

let cntBloquearPantalla = 0;
const BloquearPantalla = (blnBloquear) => {
    if (blnBloquear) {
        cntBloquearPantalla++;
    } else {
        cntBloquearPantalla--;
    }
    if (ModalDialog_show) {
        if (cntBloquearPantalla === 1){
            ModalDialog_show(
                "BloquearPantalla",
                "Espere por favor...",
                "",
                "",
                null,
                null,
                "info"
            );
        }
        if (cntBloquearPantalla === 0) {
            ModalDialog_show("", "", "", "", null, null);
        }
    }
};
const subscribeShow = (_ModalDialog_show) => {
    ModalDialog_show = _ModalDialog_show;
};

const modalDialogService = {Alert, Confirm, BloquearPantalla, subscribeShow};

export default modalDialogService;