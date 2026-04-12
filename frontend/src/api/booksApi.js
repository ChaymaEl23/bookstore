import http from "./axiosClient";
import keycloak from "../auth/keycloak"; 

export async function getBooksApi() {
    const { data } = await http.get("/api/books");
    return data;
}

// C'est cette fonction qu'il te manquait !
export async function deleteBookApi(id) {
    return await http.delete(`/api/books/${id}`, {
        headers: { Authorization: `Bearer ${keycloak.token}` }
    });
}

export async function addBookApi(book) {
    return await http.post("/api/books", book, {
        headers: { Authorization: `Bearer ${keycloak.token}` }
    });
}