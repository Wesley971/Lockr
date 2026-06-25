export interface IUser {
    id: string;
    email: string;
    createdAt: string;
    profile: {
        firstName: string;
        lastName: string;
        imgUrl?: string | null;
        phoneNumber?: string | null;
        address?: string | null;
    } | null;
}
