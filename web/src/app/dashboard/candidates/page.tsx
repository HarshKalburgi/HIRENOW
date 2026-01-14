import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Users, Mail, Phone, Calendar, Video, UserCheck, Filter, Search, ArrowUpRight, Clock, Briefcase } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock data - replace with real data from database
const candidates = [
    {
        id: "1",
        name: "Sarah Johnson",
        email: "sarah.j@email.com",
        phone: "+1 (555) 123-4567",
        position: "Senior Product Designer",
        appliedDate: new Date("2024-01-10"),
        status: "screening",
        experience: "8 years",
        location: "San Francisco, CA",
        avatar: null,
        resumeScore: 92,
        stage: "Technical Interview"
    },
    {
        id: "2",
        name: "Michael Chen",
        email: "m.chen@email.com",
        phone: "+1 (555) 234-5678",
        position: "Full Stack Developer",
        appliedDate: new Date("2024-01-12"),
        status: "interview",
        experience: "5 years",
        location: "New York, NY",
        avatar: null,
        resumeScore: 88,
        stage: "HR Round"
    },
    {
        id: "3",
        name: "Emily Rodriguez",
        email: "emily.r@email.com",
        phone: "+1 (555) 345-6789",
        position: "DevOps Engineer",
        appliedDate: new Date("2024-01-08"),
        status: "offer",
        experience: "6 years",
        location: "Austin, TX",
        avatar: null,
        resumeScore: 95,
        stage: "Offer Extended"
    },
    {
        id: "4",
        name: "David Park",
        email: "d.park@email.com",
        phone: "+1 (555) 456-7890",
        position: "Data Scientist",
        appliedDate: new Date("2024-01-15"),
        status: "new",
        experience: "4 years",
        location: "Seattle, WA",
        avatar: null,
        resumeScore: 85,
        stage: "Application Review"
    },
    {
        id: "5",
        name: "Jessica Williams",
        email: "j.williams@email.com",
        phone: "+1 (555) 567-8901",
        position: "Frontend Developer",
        appliedDate: new Date("2024-01-14"),
        status: "screening",
        experience: "3 years",
        location: "Remote",
        avatar: null,
        resumeScore: 80,
        stage: "Coding Assessment"
    },
]

const stats = {
    total: candidates.length,
    new: candidates.filter(c => c.status === "new").length,
    screening: candidates.filter(c => c.status === "screening").length,
    interview: candidates.filter(c => c.status === "interview").length,
    offer: candidates.filter(c => c.status === "offer").length,
}

export default async function CandidatesPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-end justify-between border-b-2 border-border pb-6">
                <div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                        Candidates
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Manage candidates and assign interviewers
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                        <Filter className="h-4 w-4" />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                        <Search className="h-4 w-4" />
                        Search
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-5">
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Candidates
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.total}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-primary/30 p-5 bg-primary/5 shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            New Applications
                        </p>
                        <p className="text-3xl font-bold font-display text-primary">
                            {stats.new}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            In Screening
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.screening}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Interview Stage
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.interview}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Offers Extended
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.offer}
                        </p>
                    </div>
                </div>
            </div>

            {/* Candidates Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
                {candidates.map((candidate) => (
                    <Card key={candidate.id} className="border-2 shadow-editorial hover:shadow-editorial-lg transition-all group">
                        <CardContent className="p-6">
                            {/* Candidate Header */}
                            <div className="flex items-start gap-4 mb-4">
                                <Avatar className="h-16 w-16 border-2 border-border">
                                    <AvatarImage src={candidate.avatar || undefined} />
                                    <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-lg">
                                        {candidate.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                                            {candidate.name}
                                        </h3>
                                        <Badge
                                            className={`font-semibold uppercase text-xs tracking-wide border-2 flex-shrink-0 ${
                                                candidate.status === "new"
                                                    ? "bg-primary/10 border-primary text-primary"
                                                    : candidate.status === "screening"
                                                    ? "bg-blue-50 border-blue-500 text-blue-700"
                                                    : candidate.status === "interview"
                                                    ? "bg-amber-50 border-amber-500 text-amber-700"
                                                    : "bg-emerald-50 border-emerald-500 text-emerald-700"
                                            }`}
                                        >
                                            {candidate.status}
                                        </Badge>
                                    </div>
                                    <p className="text-muted-foreground mb-2">{candidate.position}</p>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <Clock className="h-3.5 w-3.5" />
                                            {candidate.experience}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Briefcase className="h-3.5 w-3.5" />
                                            {candidate.location}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Current Stage */}
                            <div className="mb-4 p-3 bg-muted/30 border-2 border-border rounded-sm">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                                    Current Stage
                                </p>
                                <p className="font-semibold">{candidate.stage}</p>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-2 mb-4 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <span>{candidate.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    <span>{candidate.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    Applied {candidate.appliedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </div>
                            </div>

                            {/* Resume Score */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-semibold">Resume Match Score</span>
                                    <span className="text-sm font-bold font-mono">{candidate.resumeScore}%</span>
                                </div>
                                <div className="h-2 bg-muted border-2 border-border rounded-sm overflow-hidden">
                                    <div
                                        className="h-full bg-primary transition-all"
                                        style={{ width: `${candidate.resumeScore}%` }}
                                    />
                                </div>
                            </div>

                            {/* Quick Actions - HR Focus */}
                            <div className="grid grid-cols-2 gap-3 pt-4 border-t-2 border-border">
                                <button className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                    <UserCheck className="h-4 w-4" />
                                    Assign Interviewer
                                </button>
                                <button className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-border bg-background hover:bg-muted/50 font-semibold transition-colors rounded-sm">
                                    <Video className="h-4 w-4" />
                                    Schedule Interview
                                </button>
                                <Link href={`/dashboard/candidates/${candidate.id}`} className="col-span-2">
                                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                        View Full Profile
                                        <ArrowUpRight className="h-4 w-4" />
                                    </button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
