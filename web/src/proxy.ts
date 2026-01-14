import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"


export async function proxy(request: NextRequest) {
    // We can't use getSession directly here because it uses 'server-only' functions
    // which might conflict in edge runtime middleware, but simpler cookie check works

    const session = request.cookies.get("session")?.value

    // Protect /dashboard routes
    if (request.nextUrl.pathname.startsWith("/dashboard")) {
        if (!session) {
            return NextResponse.redirect(new URL("/login", request.url))
        }
    }

    // Redirect authenticated users away from auth pages
    if (request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/register")) {
        if (session) {
            return NextResponse.redirect(new URL("/dashboard", request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard/:path*", "/login", "/register"],
}
