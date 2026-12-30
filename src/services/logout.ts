import api from "./api";

export async function ExecuteLogout() {
    await api.post('/auth/logout', null, {timeout: 5000});
}