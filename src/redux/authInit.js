import axios from "axios";

export const setAuthHeader = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const initAuthHeader = (store) => {
  const token = store.getState().auth.token;

  if (token) {
    setAuthHeader(token);
  }
};
