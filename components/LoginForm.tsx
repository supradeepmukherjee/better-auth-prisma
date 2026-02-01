'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authClient } from "@/lib/authClient"

const LoginForm = () => {
  const handleGoogleSignIn = async () => {
    const data = await authClient.signIn.social({
      provider: 'google',
      callbackURL: '/dashboard'
    })
    console.log(data)
  }
  const handleGithubSignIn = async () => {
    const data = await authClient.signIn.social({
      provider: 'github',
      callbackURL: '/dashboard'
    })
    console.log(data)

  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className='text-2xl font-bold'>
            Welcome Back
          </CardTitle>
          <CardDescription>
            Sign in
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGoogleSignIn} variant='outline' className="w-full h-12 text-base bg-transparent">
            Continue with Google
          </Button>
          <Button onClick={handleGithubSignIn} variant='outline' className="w-full h-12 text-base bg-transparent">
            Continue with Github
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginForm