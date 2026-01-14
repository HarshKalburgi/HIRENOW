import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    ArrowLeft,
    Edit,
    Trash2,
    Users,
    Calendar,
    Clock,
    Target,
    MapPin,
    Briefcase,
    DollarSign,
    Share2,
    Eye,
    EyeOff,
    TrendingUp,
    CheckCircle2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock job detail data
const job = {
    id: "1",
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    experience: "5+ years",
    salary: "$140,000 - $180,000",
    status: "active",
    postedDate: new Date("2024-01-10"),
    closingDate: new Date("2024-02-10"),
    description: `We are looking for a Senior Full Stack Developer to join our growing team. You will be responsible for developing and maintaining web applications using modern technologies.

Key Responsibilities:
• Design and develop scalable web applications
• Collaborate with cross-functional teams
• Write clean, maintainable code
• Participate in code reviews
• Mentor junior developers

Technical Requirements:
• 5+ years of professional experience
• Strong proficiency in JavaScript/TypeScript
• Experience with React and Node.js
• Knowledge of SQL and NoSQL databases
• Familiarity with cloud platforms (AWS/GCP)

Nice to Have:
• Experience with Docker and Kubernetes
• Knowledge of CI/CD pipelines
• Previous experience in a startup environment`,

    requirements: [
        "Bachelor's degree in Computer Science or related field",
        "5+ years of full-stack development experience",
        "Expert knowledge of JavaScript/TypeScript",
        "Experience with React, Node.js, and modern frameworks",
        "Strong understanding of RESTful APIs and microservices",
        "Excellent problem-solving and communication skills",
    ],

    benefits: [
        "Competitive salary and equity",
        "Health, dental, and vision insurance",
        "401(k) with company match",
        "Flexible work hours and remote options",
        "Professional development budget",
        "Unlimited PTO",
    ],

    stats: {
        applications: 245,
        screening: 156,
        interview: 42,
        offer: 12,
        hired: 8,
    },

    pipeline: [
        { stage: "Applied", count: 245, percentage: 100 },
        { stage: "Screening", count: 156, percentage: 64 },
        { stage: "Interview", count: 42, percentage: 17 },
        { stage: "Offer", count: 12, percentage: 5 },
        { stage: "Hired", count: 8, percentage: 3 },
    ],

    topCandidates: [
        { name: "Sarah Johnson", score: 92, stage: "Interview" },
        { name: "Michael Chen", score: 88, stage: "Interview" },
        { name: "Emily Rodriguez", score: 95, stage: "Offer" },
    ],
}

export default async function JobDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Back Navigation */}
            <Link
                href="/dashboard/jobs"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Jobs
            </Link>

            {/* Job Header */}
            <div className="border-b-2 border-border pb-6">
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <h1 className="font-display text-4xl font-bold tracking-tight text-editorial">
                                {job.title}
                            </h1>
                            <Badge
                                className={`font-semibold uppercase text-xs tracking-wide border-2 ${
                                    job.status === "active"
                                        ? "bg-primary/10 border-primary text-primary"
                                        : "bg-muted border-muted-foreground text-muted-foreground"
                                }`}
                            >
                                {job.status}
                            </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <Briefcase className="h-4 w-4" />
                                {job.department}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4" />
                                {job.location}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Clock className="h-4 w-4" />
                                {job.type}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <DollarSign className="h-4 w-4" />
                                {job.salary}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Share2 className="h-4 w-4" />
                            Share
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Edit className="h-4 w-4" />
                            Edit
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive font-medium transition-colors rounded-sm">
                            <Trash2 className="h-4 w-4" />
                            Delete
                        </button>
                    </div>
                </div>

                {/* Dates */}
                <div className="flex items-center gap-6 mt-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Posted {job.postedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Target className="h-4 w-4" />
                        Closes {job.closingDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-5">
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-5">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Applications
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial">
                            {job.stats.applications}
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-5">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Screening
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial">
                            {job.stats.screening}
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-5">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Interview
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial">
                            {job.stats.interview}
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-5">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Offer
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial">
                            {job.stats.offer}
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-2 border-primary/30 bg-primary/5 shadow-editorial">
                    <CardContent className="p-5">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Hired
                        </div>
                        <div className="text-3xl font-bold font-display text-primary">
                            {job.stats.hired}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Description */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Job Description</h3>
                            <div className="prose prose-sm max-w-none whitespace-pre-line">
                                {job.description}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Requirements */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Requirements</h3>
                            <ul className="space-y-2">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Benefits */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Benefits</h3>
                            <ul className="space-y-2">
                                {job.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Pipeline */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Hiring Pipeline</h3>
                            <div className="space-y-3">
                                {job.pipeline.map((stage) => (
                                    <div key={stage.stage}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm font-medium">{stage.stage}</span>
                                            <span className="text-sm font-bold">{stage.count}</span>
                                        </div>
                                        <div className="h-2 bg-muted border-2 border-border rounded-sm overflow-hidden">
                                            <div
                                                className="h-full bg-primary"
                                                style={{ width: `${stage.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link href="/dashboard/applications">
                                <button className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                    View Pipeline
                                </button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Top Candidates */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Top Candidates</h3>
                            <div className="space-y-3">
                                {job.topCandidates.map((candidate) => (
                                    <div
                                        key={candidate.name}
                                        className="p-3 border-2 border-border bg-muted/30 rounded-sm"
                                    >
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-sm">{candidate.name}</span>
                                            <Badge className="bg-primary/10 border-2 border-primary text-primary text-xs font-bold">
                                                {candidate.score}%
                                            </Badge>
                                        </div>
                                        <div className="text-xs text-muted-foreground">{candidate.stage}</div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
                            <div className="space-y-2">
                                <button className="w-full px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm text-left">
                                    View All Candidates
                                </button>
                                <button className="w-full px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm text-left">
                                    Schedule Interviews
                                </button>
                                <button className="w-full px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm text-left">
                                    Download Report
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
