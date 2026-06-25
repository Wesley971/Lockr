import { api } from "../utils/axios-client";
import type { IUser } from "../types/IUser";
import type { IResponse } from "../types/IResponse";

export interface UpdateUserPayload {
    email?: string;
    phone?: string;
    address?: string;
    firstName?: string;
    lastName?: string;
    password?: string;
    currentPassword?: string;
}

export const UserApi = {
    getAllUsers: (search?: string): Promise<{ id: string; email: string }[]> =>
        api
            .get<{ id: string; email: string }[]>("/user/all", {
                params: search?.trim() ? { search: search.trim() } : undefined,
            })
            .then((r) => r.data),

    update: (id: string, data: UpdateUserPayload): Promise<IResponse<IUser>> =>
        api.put<IResponse<IUser>>(`/user/${id}`, data).then((r) => r.data),

    uploadPhoto: (id: string, file: File): Promise<IResponse<IUser>> => {
        const formData = new FormData();
        formData.append("photo", file);
        return api
            .patch<IResponse<IUser>>(`/user/${id}/photo`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
            .then((r) => r.data);
    },

    delete: (id: string): Promise<void> =>
        api.delete(`/user/${id}`).then(() => undefined),
};
