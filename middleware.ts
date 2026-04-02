import { auth } from "@/auth"
import { NextResponse } from "next/server"

const protectedRoutes = ["/admin", "/survey/[id]/edit"]
const publicRoutes = ["/login", "/"]

export async function middleware(request: any) {
  const { pathname } = request.nextUrl
  const session = await auth()

  // Check if route needs protection
  const isProtected = protectedRoutes.some(route => 
    pathname.startsWith(route.replace('[id]', ''))
  )

  // Redirect to login if accessing protected route without session
  if (isProtected && !session) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect to dashboard if logged in and accessing login
  if (pathname === "/login" && session) {
    return NextResponse.redirect(new URL("/admin", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
