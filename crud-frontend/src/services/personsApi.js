import axios from 'axios';

const API_URL = 'http://localhost:3000/api/v1/persons';

export const getPersons = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const getPersonById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

export const createPerson = async (person) => {
    const response = await axios.post(API_URL, person);
    return response.data;
};

export const updatePerson = async (id, person) => {
    const response = await axios.put(`${API_URL}/${id}`, person);
    return response.data;
};

export const deletePerson = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
