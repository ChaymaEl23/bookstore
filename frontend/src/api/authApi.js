import axios from "axios";

const authHttp = axios.create({
  baseURL: "http://localhost:5000",
});

export async function loginApi(username, password) {
  const { data } = await authHttp.post("/api/auth/login", { username, password });
  return data;
}

export async function guestApi() {
  const { data } = await authHttp.post("/api/auth/guest");
  return data;
}
