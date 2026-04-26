import api from "../../api/axios";
import routes from "../routes";


export const users = async () => {
    const response = await api.get(
        routes.dashboard.users, {
            withCredentials: true,
        }
    );

    return response?.data;
}

export const me = async () => {
    const response = await api.get(
        routes.dashboard.me, {
            withCredentials: true,
        }
    );

    return response.data;
}