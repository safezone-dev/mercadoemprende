import { signUp } from "@/modules/auth/actions/auth-actions"

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <form action={signUp} className="flex w-full max-w-sm flex-col gap-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-3"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-3"
        />

        <button className="bg-black p-3 text-white">Crear cuenta</button>
      </form>
    </main>
  )
}
