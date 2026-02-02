const BASE_URL = "http://192.168.0.102:8080";
 
export const login = async (email: string, password: string) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok){
    throw new Error("Login inválido");
  }
    
  return response.json();
};

export const register = async (
  name: string,
  email: string,
  password: string
) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, email, password }),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar");
  }

  return response.json();
};