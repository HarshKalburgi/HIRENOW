import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    ArrowLeft,
    Video,
    Calendar,
    Clock,
    User,
    FileText,
    Star,
    MessageSquare,
    Download,
    Play,
    CheckCircle2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock interview detail
const interview = {
    id: "1",
    candidateName: "Sarah Johnson",
    candidatePosition: "Senior Full Stack Developer",
    candidateEmail: "sarah.j@email.com",
    interviewerName: "John Smith",
    interviewerRole: "Engineering Manager",
    scheduledDate: new Date("2024-01-15T14:00:00"),
    duration: 60,
    type: "Technical Screen",
    status: "completed",
    meetingLink: "https://meet.example.com/abc123",
    recordingUrl: "https://recordings.example.com/abc123",

    // Evaluation
    overallRating: 4,
    ratings: [
        { category: "Technical Skills", rating: 5, notes: "Excellent knowledge of JavaScript and React" },
        { category: "Problem Solving", rating: 4, notes: "Good approach to solving complex problems" },
        { category: "Communication", rating: 4, notes: "Clear and articulate responses" },
        { category: "Code Quality", rating: 5, notes: "Clean, well-structured code" },
        { category: "Culture Fit", rating: 3, notes: "Good fit but needs more team interaction" },
    ],

    // Notes
    notes: `Strong technical candidate with excellent React and Node.js skills.

Key Highlights:
- Solved the coding challenge efficiently
- Good understanding of system design
- Previous experience at similar scale

Areas of Concern:
- Limited experience with Kubernetes
- Could improve on explaining thought process

Recommendation: Move to next round`,

    // Questions asked
    questionsAsked: [
        "Explain the difference between let, const, and var",
        "Describe your experience with React hooks",
        "How do you handle state management in large applications?",
        "Walk me through your approach to this coding problem",
    ],

    // AI Insights
    aiInsights: {
        confidenceScore: 78,
        technicalDepth: 82,
        communicationScore: 85,
        keyStrengths: [
            "Strong problem-solving approach",
            "Excellent modern JavaScript knowledge",
            "Good code organization skills",
        ],
        areasToExplore: [
            "Kubernetes and container orchestration",
            "Large-scale system design patterns",
        ],
    },
}

export default async function InterviewDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Back Navigation */}
            <Link
                href="/dashboard/interviews"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Interviews
            </Link>

            {/* Interview Header */}
            <div className="border-b-2 border-border pb-6">
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <h1 className="font-display text-4xl font-bold tracking-tight text-editorial">
                                {interview.type}
                            </h1>
                            <Badge
                                className={`font-semibold uppercase text-xs tracking-wide border-2 ${
                                    interview.status === "completed"
                                        ? "bg-primary/10 border-primary text-primary"
                                        : interview.status === "scheduled"
                                        ? "bg-amber-50 border-amber-500 text-amber-700"
                                        : "bg-red-50 border-red-500 text-red-700"
                                }`}
                            >
                                {interview.status}
                            </Badge>
                        </div>
                        <p className="text-xl text-muted-foreground mb-4">
                            {interview.candidateName} - {interview.candidatePosition}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4" />
                                {interview.scheduledDate.toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Clock className="h-4 w-4" />
                                {interview.scheduledDate.toLocaleTimeString('en-US', {
                                    hour: 'numeric',
                                    minute: '2-digit',
                                    hour12: true
                                })} ({interview.duration} min)
                            </div>
                            <div className="flex items-center gap-1.5">
                                <User className="h-4 w-4" />
                                {interview.interviewerName}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {interview.recordingUrl && (
                            <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                <Play className="h-4 w-4" />
                                View Recording
                            </button>
                        )}
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Download className="h-4 w-4" />
                            Download Report
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Overall Rating */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Overall Evaluation</h3>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`h-8 w-8 ${
                                                star <= interview.overallRating
                                                    ? "fill-amber-400 text-amber-400"
                                                    : "text-gray-300"
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-3xl font-bold font-display">
                                    {interview.overallRating}/5
                                </span>
                            </div>

                            {/* Category Ratings */}
                            <div className="space-y-4">
                                {interview.ratings.map((rating) => (
                                    <div key={rating.category} className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold">{rating.category}</span>
                                            <div className="flex gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        className={`h-4 w-4 ${
                                                            star <= rating.rating
                                                                ? "fill-amber-400 text-amber-400"
                                                                : "text-gray-300"
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{rating.notes}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Interview Notes */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Interview Notes</h3>
                            <div className="prose prose-sm max-w-none whitespace-pre-line text-foreground">
                                {interview.notes}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Questions Asked */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-4">Questions Asked</h3>
                            <ul className="space-y-2">
                                {interview.questionsAsked.map((question, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span>{question}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Candidate Info */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Candidate</h3>
                            <div className="flex items-center gap-3 mb-4">
                                <Avatar className="h-12 w-12 border-2 border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                        {interview.candidateName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-semibold">{interview.candidateName}</div>
                                    <div className="text-sm text-muted-foreground">{interview.candidatePosition}</div>
                                </div>
                            </div>
                            <Link href={`/dashboard/candidates/${interview.id}`}>
                                <button className="w-full px-4 py-2 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm text-sm">
                                    View Full Profile
                                </button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Interviewer Info */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Interviewer</h3>
                            <div className="flex items-center gap-3 mb-4">
                                <Avatar className="h-12 w-12 border-2 border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                        {interview.interviewerName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-semibold">{interview.interviewerName}</div>
                                    <div className="text-sm text-muted-foreground">{interview.interviewerRole}</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* AI Insights */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">AI Insights</h3>

                            {/* Scores */}
                            <div className="space-y-3 mb-4">
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">Confidence</span>
                                        <span className="text-sm font-bold">{interview.aiInsights.confidenceScore}%</span>
                                    </div>
                                    <div className="h-2 bg-muted border border-border rounded-sm overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${interview.aiInsights.confidenceScore}%` }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">Technical Depth</span>
                                        <span className="text-sm font-bold">{interview.aiInsights.technicalDepth}%</span>
                                    </div>
                                    <div className="h-2 bg-muted border border-border rounded-sm overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${interview.aiInsights.technicalDepth}%` }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm font-medium">Communication</span>
                                        <span className="text-sm font-bold">{interview.aiInsights.communicationScore}%</span>
                                    </div>
                                    <div className="h-2 bg-muted border border-border rounded-sm overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${interview.aiInsights.communicationScore}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Key Strengths */}
                            <div className="mb-4">
                                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Key Strengths
                                </div>
                                <ul className="space-y-1 text-sm">
                                    {interview.aiInsights.keyStrengths.map((strength, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                            <span>{strength}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Areas to Explore */}
                            <div>
                                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Areas to Explore
                                </div>
                                <ul className="space-y-1 text-sm">
                                    {interview.aiInsights.areasToExplore.map((area, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <MessageSquare className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                            <span>{area}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
