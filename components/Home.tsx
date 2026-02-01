'use client'

import { authClient } from "@/lib/authClient"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"

const HomeView = () => {
  const { data } = authClient.useSession()
  const router = useRouter()
  if (!data) return <p>Loading...</p>
  return (
    <div className="flex flex-col p-4 gap-y-4">
      Logged in as {data.user.name}
      <Button onClick={() => authClient.signOut({ fetchOptions: { onSuccess: () => router.replace('/login') } })}>
        Sign Out
      </Button>
    </div >
  )
}

export default HomeView