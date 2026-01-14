import "server-only"
import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const key = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret_key_change_me")

const cookie = {
    name: "session",
    options: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    },
    duration: 24 * 60 * 60 * 1000, // 24 hours
}

export async function encrypt(payload: any) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1day")
        .sign(key)
}

export async function decrypt(session: string | undefined = "") {
    try {
        const { payload } = await jwtVerify(session, key, {
            algorithms: ["HS256"],
        })
        return payload
    } catch (error) {
        return null
    }
}

export async function createSession(userId: string) {
    const expires = new Date(Date.now() + cookie.duration)
    const session = await encrypt({ userId, expires })

    // Ensure cookies is awaited (Next.js 15+ requirement, good practice in 14 too for future proofing)
    const cookieStore = await cookies()
    cookieStore.set(cookie.name, session, { ...cookie.options, expires } as any)
}

export async function getSession() {
    const cookieStore = await cookies()
    const session = cookieStore.get(cookie.name)?.value
    if (!session) return null
    return await decrypt(session)
}

export async function deleteSession() {
    const cookieStore = await cookies()
    cookieStore.delete(cookie.name)
}
