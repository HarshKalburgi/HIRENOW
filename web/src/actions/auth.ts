"use server"

import { z } from "zod"
import bcrypt from "bcryptjs"
import { PrismaClient } from "@prisma/client"
import { createSession, deleteSession } from "@/lib/auth"
import { redirect } from "next/navigation"

const prisma = new PrismaClient()

const registerSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
    role: z.enum(["CANDIDATE", "RECRUITER"]).default("CANDIDATE"),
})

export async function register(prevState: any, formData: FormData) {
    const result = registerSchema.safeParse(Object.fromEntries(formData))

    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors,
        }
    }

    const { email, password, name, role } = result.data

    const existingUser = await prisma.user.findUnique({
        where: { email },
    })

    if (existingUser) {
        return {
            errors: {
                email: ["Email already in use"],
            },
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    try {
        const user = await prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                role: role as "CANDIDATE" | "RECRUITER",
            },
        })

        if (role === "RECRUITER") {
            const org = await prisma.organization.create({
                data: {
                    name: `${name}'s Company`,
                    slug: email.split('@')[0].toLowerCase() + '-' + Math.random().toString(36).substring(7),
                    users: {
                        connect: { id: user.id }
                    }
                }
            })
        }

        await createSession(user.id)
    } catch (error) {
        return {
            errors: {
                email: ["Failed to create account. Please try again."],
            }
        }
    }

    redirect("/dashboard")
}

const loginSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(1, { message: "Password is required" }),
})

export async function login(prevState: any, formData: FormData) {
    const result = loginSchema.safeParse(Object.fromEntries(formData))

    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors,
        }
    }

    const { email, password } = result.data

    const user = await prisma.user.findUnique({
        where: { email },
    })

    // Check password logic
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return {
            errors: {
                email: ["Invalid email or password"],
            },
        }
    }

    await createSession(user.id)
    redirect("/dashboard")
}

export async function logout() {
    await deleteSession()
    redirect("/login")
}
