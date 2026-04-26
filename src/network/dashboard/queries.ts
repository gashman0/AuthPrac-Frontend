import { useQuery } from "@tanstack/react-query";
import queryKeys from "../query-keys";
import { users, me } from ".";
import type { usersResponseType } from "./types";

export const useUsers = () => {
    return useQuery<usersResponseType>({
        queryKey: queryKeys.users.getUsers,
        queryFn: users,
    })
}

export const useMe = () => {
    return useQuery({
        queryKey: queryKeys.users.getMe,
        queryFn: me,
    })
}