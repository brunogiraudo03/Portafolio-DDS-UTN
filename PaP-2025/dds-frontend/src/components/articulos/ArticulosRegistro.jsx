import React from "react";
import { useForm } from "react-hook-form";

export default function ArticulosRegistro({
    AccionABMC,
    Categorias,
    Item,
    Grabar,
    Volver
}) {

    const {
        register,
        handleSubmit,
        formState: { errors, touchedFields, isValid, isSubmitted },
    } = useForm({ values: Item });

    const onSubmit = (data) => {
        Grabar(data);
    }
    
    if (!Item) return null;
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="container-fluid">
                <fieldset disabled={AccionABMC === "C"}>
                    {/* campo nombre */}
                    <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="Nombre">
                            Nombre<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div>
                        <input
                            id="Nombre"
                            type="text"
                            {...register("Nombre", {
                                required: { value: true, message: "Nombre es requerido" },
                                minLength: {
                                    value: 5,
                                    message: "Nombre debe tener al menos 5 caracteres",
                                },
                                maxLength: {
                                    value: 60,
                                    message: "Nombre no debe tener como maximo 60 caracteres",
                                }
                            })}
                            autoFocus
                            className={"form-control " + (errors?.Nombre ? "is-invalid" : "")}
                        />
                        {errors?.Nombre && (touchedFields?.Nombre || isSubmitted) && (
                            <div className="invalid-feedback">
                                {errors?.Nombre?.message}
                            </div>
                        )}
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="Precio">
                            Precio<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input
                            id="Precio"
                            type="number" step=".01"
                            {...register("Precio", {
                                required: { value: true, message: "Precio es requerido" },
                                min: {
                                    value: 0.01,
                                    message: "Precio debe ser mayor a 0",
                                },
                                max: {
                                    value: 999999.99,
                                    message: "Precio de ser menor o igual a 999999.99",
                                },
                            })}
                            className={"form-control" + (errors?.Precio ? "is-invalid" : "")}
                        />
                        <div className="invalid-feedback">{(errors?.Precio && (touchedFields?.Precio || isSubmitted)) ? errors?.Precio?.message : null}</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="Stock">
                            Stock<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input
                            id="Stock"
                            type="number"
                            {...register("Stock", {
                                required: { value: true, message: "Stock es requerido" },
                                min: {
                                    value: 0,
                                    message: "Stock debe ser mayor a 0",
                                },
                                max: {
                                    value: 999999,
                                    message: "Stock debe ser menor o igual a 999999",
                                },
                            })}
                            className={"form-control" + (errors?.Stock ? "is-invalid" : "")}
                        />
                        <div className="invalid-feedback">{(errors?.Stock && (touchedFields?.Stock || isSubmitted)) ? errors?.Stock?.message : null}</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="CodigoDeBarra">
                            Codigo De Barra<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input
                            id="CodigoDeBarra"
                            type="text"
                            {...register("CodigoDeBarra", {
                                required: {
                                    value: true,
                                    message: "Codigo de Barra es requerido",
                                },
                                pattern: {
                                    value: /^[0-9]{13}$/,
                                    message: "Codigo de Barra debe ser un numero de 13 digitos",
                                },
                            })}
                            className={"form-control" + (errors?.CodigoDeBarra ? "is-invalid" : "")}
                        />
                        <div className="invalid-feedback">{(errors?.CodigoDeBarra && (touchedFields?.CodigoDeBarra || isSubmitted)) ? errors?.CodigoDeBarra?.message : null}</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="IdCategoria">
                            Categoria<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <select
                            id="IdCategoria"
                            {...register("IdCategoria", {
                                required: {
                                    value: true,
                                    message: "Categoria es requerida",
                                },
                            })}
                            className={"form-control" + (errors?.IdCategoria ? "is-invalid" : "")}
                        >
                            <option value="" key={1}></option>
                            {Categorias?.map((x) => (
                                <option value={x.IdCategoria} key={x.IdCategoria}>
                                    {x.Nombre}
                                </option>
                            ))}
                        </select>
                        <div className="invalid-feedback">{(errors?.IdCategoria && (touchedFields?.IdCategoria || isSubmitted)) ? errors?.IdCategoria?.message : null}</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="FechaAlta">
                            Fecha Alta<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input
                            id="FechaAlta"
                            type="date"
                            {...register("FechaAlta", {
                                required: {
                                    value: true,
                                    message: "Fecha Alta es requerida",
                                }
                            })}
                            className={"form-control" + (errors?.FechaAlta? "is-invalid" : "")}
                        />
                        <div className="invalid-feedback">{(errors?.FechaAlta && (touchedFields?.FechaAlta || isSubmitted)) ? errors?.FechaAlta?.message : null}</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label className="col-form-label" htmlFor="Activo">
                            Activo<span className="text-danger">*</span>:
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <select
                            id="Activo"
                            {...register("Activo", {
                                required: {
                                    value: true,
                                    message: "Activo es requerido",
                                }
                            })}
                            className={"form-control" + (errors?.Activo? "is-invalid" : "")}
                            disabled
                        >
                            <option value={null}></option>
                            <option value={false}>NO</option>
                            <option value={true}>SI</option>
                        </select>
                        <div className="invalid-feedback">{(errors?.Activo && (touchedFields?.Activo || isSubmitted)) ? errors?.Activo?.message : null}</div>
                    </div>
                </div>
                </fieldset>
                {/* Botones Grabar, Cancelar/Volver' */}
                <hr />
                <div className="row justify-content-center">
                    <div className="col text-center botones">
                        {AccionABMC !== "C" && (
                            <button type="submit"
                                className="btn btn-primary">
                                <i className="fa fa-check"></i> Grabar
                            </button>
                        )}
                        <button
                            type="button"
                            className="btn btn-warning"
                            onClick={() => Volver()}
                        >
                            <i className="fa fa-undo"></i>
                            {AccionABMC === "C" ? " Volver" : " Cancelar"}
                        </button>
                    </div>
                </div>
                {/* texto: Revisar los datos ingresados... */}
                {!isValid && isSubmitted && (
                    <div className="row alert alert-danger mensajesAlert">
                        <i className="fa fa-exclamation-sign"></i>
                        Revisar los datos ingresados...
                    </div>
                )}
            </div>
        </form>
    );
}