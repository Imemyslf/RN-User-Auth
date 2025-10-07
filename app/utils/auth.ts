import axios from "axios";
import { ResponseType } from "../types/types";

const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

const authenticate = async (mode: string, email: string, password: string) => {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}`;

  const response = await axios.post(url, {
    email: email,
    password: password,
    returnSecureToken: true,
  });
  const data: ResponseType = response.data;
  console.log(data.idToken);
  return data.idToken;
};

export const createUser = (email: string, password: string) => {
  return authenticate("signUp", email, password);
};

export const loginUser = (email: string, password: string) => {
  return authenticate("signInWithPassword", email, password);
};
