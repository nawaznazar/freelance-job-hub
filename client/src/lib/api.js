const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export function getToken(){
  return localStorage.getItem("token") || "";
}
export function setSession(token, user){
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}
export function clearSession(){
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
export function getUser(){
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}

async function request(path, { method="GET", body, token } = {}){
  const headers = { "Content-Type":"application/json" };
  if(token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(()=> ({}));
  if(!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const api = {
  get: (p)=> request(p, { token: getToken() }),
  post: (p,b)=> request(p, { method:"POST", body:b, token: getToken() }),
  publicPost: (p,b)=> request(p, { method:"POST", body:b }),
};
