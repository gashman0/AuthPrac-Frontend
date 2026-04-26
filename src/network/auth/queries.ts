import { useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import queryKeys from "../query-keys";
import type { loginPayload, signUpPayload } from "./types";
import { login, signUp, logout } from ".";

export const useLogin = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: loginPayload) => login(payload),
        onSuccess: () => {
            console.log('Login successful')
        },
        onError: () => {
            console.log('Failed to login')
        }
    });
}

export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: FormData) => signUp(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: queryKeys.users.getUsers,
            }),
            console.log('User was created successfully');
        },
        onError: () => {
            console.log('Failed to signup');
        }

    })
}

export const useLogout = () => {
    return useMutation({
        mutationFn: () => logout(),
        onSuccess: () => {
            alert('You have been logged out')
        }
    })
}