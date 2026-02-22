import { authClient } from "@/lib/auth-client"
import { LoginData } from "@/types/user"
import { useMutation } from "@tanstack/react-query"

export const useSession = () => {
  return authClient.useSession()
}

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (data: LoginData) => {
      const { error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      })
      if (error) {
        throw new Error(error.message)
      }
    },
  })
}

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: async () => {
      await authClient.signOut()
    },
  })
}
