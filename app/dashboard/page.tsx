import { signOut } from "@/modules/auth/actions/auth-actions"

export default function DashboardPage() {
  return (
    <main className="p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard MercadoEmprende</h1>

        <form action={signOut}>
          <button className="rounded bg-red-500 px-4 py-2 text-white">
            Logout
          </button>
        </form>
      </div>
    </main>
  )
}
