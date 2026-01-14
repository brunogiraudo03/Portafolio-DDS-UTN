import axios from "axios";
import { API_URL } from "../constants/constants";
import { get } from "react-hook-form";

const getLibros = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const getLibrosByTitulo = async (titulo) => {
    try {
        const response = await axios.get(`${API_URL}?search=${titulo}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const createLibro = async (libro) => {
    try {
        const response = await axios.post(API_URL, libro);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const deleteLibro = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const getLibroById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const updateLibro = async (id, libro) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, libro);
        return response.data;
    } catch (error) {
        if (error.response) {
            return error.response.data; // Devuelve el error de la respuesta del servidor
        }
    }
}

const libros_services = {
    getLibros,
    getLibrosByTitulo,
    createLibro,
    deleteLibro,
    getLibroById,
    updateLibro
}

export {libros_services}