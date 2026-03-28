const API_BASE_URL = "http://localhost:5000/api/v1";

const getHeaders = (token, isJson = true) => {
  const headers = {};
  if (isJson) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
};

export const registerUser = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const loginUser = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const getProfile = async (token) => {
  const response = await fetch(`${API_BASE_URL}/auth/profile`, {
    method: "GET",
    headers: getHeaders(token, false),
  });
  return handleResponse(response);
};

export const getTasks = async (token) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "GET",
    headers: getHeaders(token, false),
  });
  return handleResponse(response);
};

export const createTask = async (payload, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const updateTask = async (id, payload, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "PUT",
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const deleteTask = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: getHeaders(token, false),
  });
  return handleResponse(response);
};
