import Link from "next/link"
import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Plus, MapPin, Building2, Clock, Users, MoreVertical, Eye, Edit, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const prisma = new PrismaClient()

export default async function JobsPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    const user = await prisma.user.findUnique({
        where: { id: session.userId as string }
    })

    const jobs = await prisma.job.findMany({
        where: user?.organizationId ? { organizationId: user.organizationId } : {},
        orderBy: { createdAt: "desc" },
        include: {
            _count: {
                select: { applications: true }
            }
        }
    })

    const stats = {
        total: jobs.length,
        published: jobs.filter(j => j.status === "PUBLISHED").length,
        draft: jobs.filter(j => j.status === "DRAFT").length,
        applications: jobs.reduce((sum, j) => sum + j._count.applications, 0),
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-end justify-between border-b-2 border-border pb-6">
                <div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                        Job Openings
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Manage and track your active job postings
                    </p>
                </div>
                <Link href="/dashboard/jobs/new">
                    <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                        <Plus className="h-5 w-5" />
                        Post New Job
                    </button>
                </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Total Jobs
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.total}
                            </p>
                        </div>
                        <Building2 className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Published
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.published}
                            </p>
                        </div>
                        <Eye className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Drafts
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.draft}
                            </p>
                        </div>
                        <Edit className="h-8 w-8 text-muted-foreground" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Applications
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.applications}
                            </p>
                        </div>
                        <Users className="h-8 w-8 text-primary" />
                    </div>
                </div>
            </div>

            {/* Jobs List */}
            <div className="border-2 border-border bg-card shadow-editorial">
                {/* Table Header */}
                <div className="border-b-2 border-border bg-muted/30 px-6 py-4">
                    <h2 className="font-display text-2xl font-semibold">All Positions</h2>
                </div>

                {/* Table Content */}
                {jobs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                        <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="font-display text-2xl font-semibold mb-2">No jobs yet</h3>
                        <p className="text-muted-foreground mb-6 max-w-md">
                            Get started by posting your first job opening and start receiving applications
                        </p>
                        <Link href="/dashboard/jobs/new">
                            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                <Plus className="h-5 w-5" />
                                Post Your First Job
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y-2 divide-border">
                        {jobs.map((job: any) => (
                            <div
                                key={job.id}
                                className="p-6 hover:bg-muted/20 transition-colors group"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    {/* Job Info */}
                                    <div className="flex-1 space-y-3">
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors mb-2">
                                                    {job.title}
                                                </h3>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                                    {job.location && (
                                                        <span className="flex items-center gap-1.5">
                                                            <MapPin className="h-4 w-4" />
                                                            {job.location}
                                                        </span>
                                                    )}
                                                    {job.type && (
                                                        <span className="flex items-center gap-1.5">
                                                            <Building2 className="h-4 w-4" />
                                                            {job.type}
                                                        </span>
                                                    )}
                                                    <span className="flex items-center gap-1.5">
                                                        <Clock className="h-4 w-4" />
                                                        {new Date(job.createdAt).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status and Applications */}
                                        <div className="flex items-center gap-4">
                                            <Badge
                                                variant={job.status === "PUBLISHED" ? "default" : "secondary"}
                                                className={`font-semibold uppercase tracking-wide border-2 ${
                                                    job.status === "PUBLISHED"
                                                        ? "bg-primary/10 border-primary text-primary"
                                                        : job.status === "DRAFT"
                                                        ? "bg-muted border-muted-foreground text-muted-foreground"
                                                        : "bg-amber-50 border-amber-500 text-amber-700"
                                                }`}
                                            >
                                                {job.status}
                                            </Badge>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Users className="h-4 w-4 text-muted-foreground" />
                                                <span className="font-semibold">{job._count.applications}</span>
                                                <span className="text-muted-foreground">applications</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <Link href={`/dashboard/jobs/${job.id}`}>
                                            <button className="p-2 hover:bg-primary/10 text-muted-foreground hover:text-primary rounded-sm transition-colors">
                                                <Eye className="h-5 w-5" />
                                            </button>
                                        </Link>
                                        <Link href={`/dashboard/jobs/${job.id}/edit`}>
                                            <button className="p-2 hover:bg-primary/10 text-muted-foreground hover:text-primary rounded-sm transition-colors">
                                                <Edit className="h-5 w-5" />
                                            </button>
                                        </Link>
                                        <button className="p-2 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded-sm transition-colors">
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                        <button className="p-2 hover:bg-muted text-muted-foreground rounded-sm transition-colors">
                                            <MoreVertical className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
