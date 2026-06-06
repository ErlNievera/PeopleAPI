import axios from "axios";
const API_URL = "http://localhost:5107/api/People";

export const getPeople = () => {
  return axios.get(API_URL);
};

export const getPerson = (id: number) => {
  return axios.get(`${API_URL}/${id}`);
};

// CREATE
export const createPerson = (person: any) => {
  return axios.post(API_URL, person);
};

// UPDATE
export const updatePerson = (id: number, person: any) => {
  return axios.put(`${API_URL}/${id}`, person);
};

// DELETE
export const deletePerson = (id: number) => {
  return axios.delete(`${API_URL}/${id}`);
};