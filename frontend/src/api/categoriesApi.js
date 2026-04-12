import http from "./axiosClient";

/**
 * Récupère toutes les catégories depuis le backend
 */
export async function getCategoriesApi() {
  return await http.get("api/categories");
}

/**
 * Envoie une nouvelle catégorie au backend
 * @param {Object} c - L'objet catégorie (ex: { name: "Histoire" })
 */
export async function addCategoryApi(c) {
  return await http.post("api/categories", c);
}