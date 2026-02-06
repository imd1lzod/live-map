import { useMutation } from "@tanstack/react-query";
import { login } from "../api/register.api";

export function useLogin() {
        return useMutation({
                mutationFn: login
        })
}