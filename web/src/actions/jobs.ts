"use server"

import { z } from "zod"
import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"

const prisma = new PrismaClient()

const jobSchema = z.object({
    title: z.string().min(2, { message: "Title must be at least 2 characters" }),
    description: z.string().min(10, { message: "Description must be at least 10 characters" }),
    location: z.string().min(2, { message: "Location is required" }),
    type: z.string().optional(),
    salaryRange: z.string().optional(),
})

export async function createJob(prevState: any, formData: FormData) {
    const session = await getSession()
    if (!session) {
        redirect("/login")
    }

    const result = jobSchema.safeParse(Object.fromEntries(formData))

    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors,
        }
    }

    const { title, description, location, type, salaryRange } = result.data

    const user = await prisma.user.findUnique({
        where: { id: session.userId as string },
        include: { organization: true }
    })

    if (!user || !user.organizationId) {
        return {
            errors: {
                title: ["You must be part of an organization to post a job."],
            },
        }
    }

    try {
        await prisma.job.create({
            data: {
                title,
                description,
                location,
                type,
                salaryRange,
                organizationId: user.organizationId,
            }
        })
    } catch (error) {
        return {
            errors: {
                title: ["Failed to create job. Please try again."],
            },
        }
    }

    redirect("/dashboard/jobs")
}
