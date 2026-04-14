import http from "./axiosClient";

export async function getBooksApi() {
    const { data } = await http.get("/api/books");
    return data;
}

export async function getBookByIdApi(id) {
    const { data } = await http.get(`/api/books/${id}`);
    return data;
}

export async function deleteBookApi(id) {
    return await http.delete(`/api/books/${id}`);
}

export async function addBookApi(book) {
    return await http.post("/api/books", book);
}

export async function updateBookApi(id, book) {
    return await http.put(`/api/books/${id}`, book);
}