// http forventes at have en get(url) der returnerer { data: ... }
export async function fetchUserById(id, http) {
    const res = await http.get(`/users/${id}`)
    return res.data
}