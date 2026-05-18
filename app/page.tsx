import { supabase } from "@/lib/supabase/client"

export default async function Home() {
  const { data, error } = await supabase
    .from("test")
    .select("*")

  console.log(data)

  return (
    <div>
      MercadoEmprende
    </div>
  )
}