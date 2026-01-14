import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Video, Calendar, Clock, User, Users, CheckCircle2, AlertCircle, XCircle, Filter, Plus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock data - replace with real data
const interviews = [
    {
        id: "1",
        candidateName: "Sarah Johnson",
        candidatePosition: "Senior Product Designer",
        interviewerName: "John Smith",
        interviewerRole: "Design Lead",
        scheduledDate: new Date("2024-01-20T10:00:00"),
        duration: 60,
        type: "Technical",
        status: "scheduled",
        meetingLink: "https://meet.example.com/abc123",
    },
    {
        id: "2",
        candidateName: "Michael Chen",
        candidatePosition: "Full Stack Developer",
        interviewerName: "Emily Brown",
        interviewerRole: "Engineering Manager",
        scheduledDate: new Date("2024-01-20T14:00:00"),
        duration: 45,
        type: "Technical",
        status: "scheduled",
        meetingLink: "https://meet.example.com/def456",
    },
    {
        id: "3",
        candidateName: "Emily Rodriguez",
        candidatePosition: "DevOps Engineer",
        interviewerName: "David Wilson",
        interviewerRole: "DevOps Lead",
        scheduledDate: new Date("2024-01-20T16:00:00"),
        duration: 60,
        type: "System Design",
        status: "scheduled",
        meetingLink: "https://meet.example.com/ghi789",
    },
    {
        id: "4",
        candidateName: "Alex Thompson",
        candidatePosition: "Product Manager",
        interviewerName: "Sarah Martinez",
        interviewerRole: "VP Product",
        scheduledDate: new Date("2024-01-19T15:00:00"),
        duration: 45,
        type: "Behavioral",
        status: "completed",
        meetingLink: "https://meet.example.com/jkl012",
    },
    {
        id: "5",
        candidateName: "Jessica Williams",
        candidatePosition: "Frontend Developer",
        interviewerName: "Not Assigned",
        interviewerRole: null,
        scheduledDate: new Date("2024-01-21T11:00:00"),
        duration: 60,
        type: "Coding",
        status: "pending",
        meetingLink: null,
    },
    {
        id: "6",
        candidateName: "Robert Lee",
        candidatePosition: "Backend Developer",
        interviewerName: "Michael Davis",
        interviewerRole: "Senior Engineer",
        scheduledDate: new Date("2024-01-18T13:00:00"),
        duration: 60,
        type: "Technical",
        status: "cancelled",
        meetingLink: null,
    },
]

const stats = {
    today: interviews.filter(i => {
        const today = new Date()
        const iDate = new Date(i.scheduledDate)
        return iDate.toDateString() === today.toDateString() && i.status === "scheduled"
    }).length,
    scheduled: interviews.filter(i => i.status === "scheduled").length,
    pending: interviews.filter(i => i.status === "pending").length,
    completed: interviews.filter(i => i.status === "completed").length,
}

export default async function InterviewsPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    // Group interviews by date
    const groupedInterviews = interviews.reduce((acc, interview) => {
        const dateKey = new Date(interview.scheduledDate).toDateString()
        if (!acc[dateKey]) {
            acc[dateKey] = []
        }
        acc[dateKey].push(interview)
        return acc
    }, {} as Record<string, typeof interviews>)

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-end justify-between border-b-2 border-border pb-6">
                <div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                        Interviews
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Manage and assign interviewers to scheduled interviews
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                        <Filter className="h-4 w-4" />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                        <Plus className="h-5 w-5" />
                        Schedule Interview
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <div className="border-2 border-primary/30 p-6 bg-primary/5 shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Today's Interviews
                            </p>
                            <p className="text-3xl font-bold font-display text-primary">
                                {stats.today}
                            </p>
                        </div>
                        <Calendar className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Scheduled
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.scheduled}
                            </p>
                        </div>
                        <CheckCircle2 className="h-8 w-8 text-primary" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Pending Assignment
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.pending}
                            </p>
                        </div>
                        <AlertCircle className="h-8 w-8 text-amber-500" />
                    </div>
                </div>
                <div className="border-2 border-border p-6 bg-card shadow-editorial">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                Completed
                            </p>
                            <p className="text-3xl font-bold font-display text-editorial">
                                {stats.completed}
                            </p>
                        </div>
                        <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
                    </div>
                </div>
            </div>

            {/* Interviews by Date */}
            <div className="space-y-6">
                {Object.entries(groupedInterviews)
                    .sort(([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime())
                    .map(([dateKey, dayInterviews]) => {
                        const date = new Date(dateKey)
                        const isToday = date.toDateString() === new Date().toDateString()

                        return (
                            <div key={dateKey}>
                                {/* Date Header */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`px-4 py-2 border-2 rounded-sm ${isToday ? 'bg-primary/10 border-primary' : 'bg-muted/30 border-border'}`}>
                                        <p className={`text-sm font-semibold uppercase tracking-wider ${isToday ? 'text-primary' : 'text-foreground'}`}>
                                            {isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'long' })}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </p>
                                    </div>
                                    <div className="h-px flex-1 bg-border" />
                                </div>

                                {/* Interviews List */}
                                <div className="grid gap-4">
                                    {dayInterviews.map((interview) => (
                                        <Card key={interview.id} className="border-2 shadow-editorial hover:shadow-editorial-lg transition-all">
                                            <CardContent className="p-6">
                                                <div className="flex items-start gap-6">
                                                    {/* Time */}
                                                    <div className="flex flex-col items-center justify-center w-20 flex-shrink-0 p-3 border-2 border-border bg-muted/30 rounded-sm">
                                                        <span className="text-2xl font-bold font-display text-editorial">
                                                            {new Date(interview.scheduledDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).split(' ')[0]}
                                                        </span>
                                                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                                                            {new Date(interview.scheduledDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).split(' ')[1]}
                                                        </span>
                                                    </div>

                                                    {/* Interview Details */}
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div>
                                                                <div className="flex items-center gap-3 mb-2">
                                                                    <h3 className="font-display text-xl font-semibold">
                                                                        {interview.candidateName}
                                                                    </h3>
                                                                    <Badge className={`font-semibold uppercase text-xs tracking-wide border-2 ${
                                                                        interview.status === "scheduled"
                                                                            ? "bg-primary/10 border-primary text-primary"
                                                                            : interview.status === "pending"
                                                                            ? "bg-amber-50 border-amber-500 text-amber-700"
                                                                            : interview.status === "completed"
                                                                            ? "bg-muted border-muted-foreground text-muted-foreground"
                                                                            : "bg-red-50 border-red-500 text-red-700"
                                                                    }`}>
                                                                        {interview.status}
                                                                    </Badge>
                                                                </div>
                                                                <p className="text-muted-foreground mb-2">{interview.candidatePosition}</p>
                                                                <div className="flex items-center gap-4 text-sm">
                                                                    <Badge variant="outline" className="font-medium border-2">
                                                                        {interview.type}
                                                                    </Badge>
                                                                    <span className="flex items-center gap-1.5 text-muted-foreground">
                                                                        <Clock className="h-4 w-4" />
                                                                        {interview.duration} min
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Interviewer Info */}
                                                        <div className="flex items-center gap-4 p-4 bg-muted/30 border-2 border-border rounded-sm mb-4">
                                                            <Avatar className="h-10 w-10 border-2 border-border">
                                                                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                                                    {interview.interviewerName !== "Not Assigned"
                                                                        ? interview.interviewerName.split(' ').map(n => n[0]).join('')
                                                                        : "?"}
                                                                </AvatarFallback>
                                                            </Avatar>
                                                            <div className="flex-1">
                                                                <p className="font-semibold">
                                                                    {interview.interviewerName === "Not Assigned" ? "No Interviewer Assigned" : interview.interviewerName}
                                                                </p>
                                                                {interview.interviewerRole && (
                                                                    <p className="text-sm text-muted-foreground">{interview.interviewerRole}</p>
                                                                )}
                                                            </div>
                                                            {interview.status === "pending" && (
                                                                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                                                    <User className="h-4 w-4" />
                                                                    Assign Interviewer
                                                                </button>
                                                            )}
                                                        </div>

                                                        {/* Actions */}
                                                        <div className="flex items-center gap-3">
                                                            {interview.status === "scheduled" && interview.meetingLink && (
                                                                <Link href={interview.meetingLink} className="flex-1">
                                                                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                                                        <Video className="h-4 w-4" />
                                                                        Join Interview
                                                                    </button>
                                                                </Link>
                                                            )}
                                                            <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                                                <User className="h-4 w-4" />
                                                                Change Interviewer
                                                            </button>
                                                            <button className="px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                                                Reschedule
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
            </div>
        </div>
    )
}
