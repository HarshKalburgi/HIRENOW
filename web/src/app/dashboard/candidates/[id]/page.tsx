import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    ArrowLeft,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Briefcase,
    Award,
    FileText,
    Video,
    Code2,
    MessageSquare,
    Download,
    Send,
    UserCheck,
    Clock,
    Target,
    TrendingUp,
    CheckCircle2,
    XCircle,
    AlertCircle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock detailed candidate data
const candidate = {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    position: "Senior Full Stack Developer",
    status: "screening",
    stage: "Technical Interview",
    appliedDate: new Date("2024-01-10"),
    resumeScore: 92,
    experience: "8 years",
    expectedSalary: "$140,000 - $160,000",
    availability: "2 weeks notice",
    linkedin: "linkedin.com/in/sarahjohnson",
    portfolio: "sarahjohnson.dev",

    // Timeline
    timeline: [
        { date: "2024-01-10", event: "Application Submitted", status: "completed" },
        { date: "2024-01-11", event: "Resume Screening", status: "completed", score: 92 },
        { date: "2024-01-13", event: "Technical Assessment", status: "completed", score: 88 },
        { date: "2024-01-15", event: "Technical Interview", status: "in-progress" },
        { date: "TBD", event: "Final Interview", status: "pending" },
        { date: "TBD", event: "Offer", status: "pending" },
    ],

    // Assessments
    assessments: [
        {
            id: "1",
            name: "JavaScript Fundamentals",
            completedDate: "2024-01-13",
            score: 88,
            totalPoints: 100,
            timeSpent: 42,
            status: "passed",
        },
        {
            id: "2",
            name: "React & Frontend",
            completedDate: "2024-01-13",
            score: 91,
            totalPoints: 100,
            timeSpent: 38,
            status: "passed",
        },
    ],

    // Interviews
    interviews: [
        {
            id: "1",
            type: "Technical Screen",
            date: new Date("2024-01-15T14:00:00"),
            interviewer: "John Smith",
            duration: 60,
            status: "scheduled",
            rating: null,
        },
    ],

    // Skills
    skills: {
        languages: ["JavaScript", "TypeScript", "Python", "SQL"],
        frameworks: ["React", "Node.js", "Express", "Django"],
        tools: ["Git", "Docker", "AWS", "PostgreSQL"],
        soft: ["Team Leadership", "Agile", "Communication"],
    },

    // Notes
    notes: [
        {
            id: "1",
            author: "John Doe",
            date: "2024-01-12",
            text: "Strong technical background, excellent communication skills. Resume shows progressive responsibility.",
        },
        {
            id: "2",
            author: "Jane Smith",
            date: "2024-01-13",
            text: "Technical assessment scores are impressive. Particularly strong in React and modern JavaScript.",
        },
    ],
}

export default async function CandidateDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Back Navigation */}
            <Link
                href="/dashboard/candidates"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Candidates
            </Link>

            {/* Candidate Header */}
            <div className="border-b-2 border-border pb-6">
                <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-6">
                        <Avatar className="h-24 w-24 border-4 border-border">
                            <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-3xl">
                                {candidate.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                                {candidate.name}
                            </h1>
                            <p className="text-xl text-muted-foreground mb-4">{candidate.position}</p>
                            <div className="flex flex-wrap gap-3 text-sm">
                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    {candidate.email}
                                </div>
                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    {candidate.phone}
                                </div>
                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    {candidate.location}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Download className="h-4 w-4" />
                            Download Resume
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Video className="h-4 w-4" />
                            Schedule Interview
                        </button>
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Send className="h-4 w-4" />
                            Move to Next Stage
                        </button>
                    </div>
                </div>

                {/* Status Badges */}
                <div className="flex items-center gap-3 mt-6">
                    <Badge className="bg-primary/10 border-2 border-primary text-primary font-semibold uppercase tracking-wide">
                        {candidate.status}
                    </Badge>
                    <Badge variant="outline" className="border-2 font-medium">
                        {candidate.stage}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Applied {candidate.appliedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <Target className="h-4 w-4 text-primary" />
                        <span className="font-semibold">Resume Match: {candidate.resumeScore}%</span>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Timeline */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-6">Hiring Pipeline Progress</h3>
                            <div className="space-y-4">
                                {candidate.timeline.map((item, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`h-10 w-10 rounded-full border-2 flex items-center justify-center ${
                                                    item.status === "completed"
                                                        ? "bg-primary border-primary"
                                                        : item.status === "in-progress"
                                                        ? "bg-amber-500 border-amber-500"
                                                        : "bg-muted border-border"
                                                }`}
                                            >
                                                {item.status === "completed" ? (
                                                    <CheckCircle2 className="h-5 w-5 text-white" />
                                                ) : item.status === "in-progress" ? (
                                                    <Clock className="h-5 w-5 text-white" />
                                                ) : (
                                                    <Circle className="h-5 w-5 text-muted-foreground" />
                                                )}
                                            </div>
                                            {index < candidate.timeline.length - 1 && (
                                                <div className="h-12 w-px bg-border mt-2" />
                                            )}
                                        </div>
                                        <div className="flex-1 pb-4">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="font-semibold">{item.event}</h4>
                                                {item.score && (
                                                    <Badge variant="outline" className="border-2 font-bold">
                                                        {item.score}%
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">{item.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Assessments */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-6">Assessment Results</h3>
                            <div className="space-y-4">
                                {candidate.assessments.map(assessment => (
                                    <div
                                        key={assessment.id}
                                        className="p-4 border-2 border-border bg-muted/30 rounded-sm"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h4 className="font-semibold mb-1">{assessment.name}</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Completed on {assessment.completedDate}
                                                </p>
                                            </div>
                                            <Badge className="bg-primary/10 border-2 border-primary text-primary font-bold">
                                                {assessment.status}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-6 text-sm">
                                            <div className="flex items-center gap-2">
                                                <Target className="h-4 w-4 text-muted-foreground" />
                                                <span className="font-semibold">{assessment.score}/{assessment.totalPoints}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <span>{assessment.timeSpent} min</span>
                                            </div>
                                        </div>
                                        <div className="mt-3">
                                            <div className="h-2 bg-muted border-2 border-border rounded-sm overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${assessment.score}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Interviews */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-6">Interviews</h3>
                            <div className="space-y-4">
                                {candidate.interviews.map(interview => (
                                    <div
                                        key={interview.id}
                                        className="p-4 border-2 border-border bg-muted/30 rounded-sm"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h4 className="font-semibold mb-1">{interview.type}</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    with {interview.interviewer}
                                                </p>
                                            </div>
                                            <Badge className="bg-amber-50 border-2 border-amber-500 text-amber-700 font-semibold uppercase text-xs">
                                                {interview.status}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-6 text-sm">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                                <span>{interview.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <span>{interview.date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Video className="h-4 w-4 text-muted-foreground" />
                                                <span>{interview.duration} min</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notes */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-display text-2xl font-bold">Internal Notes</h3>
                                <button className="px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm text-sm">
                                    Add Note
                                </button>
                            </div>
                            <div className="space-y-4">
                                {candidate.notes.map(note => (
                                    <div key={note.id} className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold text-sm">{note.author}</span>
                                            <span className="text-xs text-muted-foreground">{note.date}</span>
                                        </div>
                                        <p className="text-sm">{note.text}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Sidebar: Quick Info */}
                <div className="space-y-6">
                    {/* Quick Details */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Details</h3>
                            <div className="space-y-3 text-sm">
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Experience</div>
                                    <div className="font-medium">{candidate.experience}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Expected Salary</div>
                                    <div className="font-medium">{candidate.expectedSalary}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Availability</div>
                                    <div className="font-medium">{candidate.availability}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">LinkedIn</div>
                                    <a href={`https://${candidate.linkedin}`} className="font-medium text-primary hover:underline">
                                        View Profile
                                    </a>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Portfolio</div>
                                    <a href={`https://${candidate.portfolio}`} className="font-medium text-primary hover:underline">
                                        Visit Website
                                    </a>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-4">Skills</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Languages</div>
                                    <div className="flex flex-wrap gap-2">
                                        {candidate.skills.languages.map(skill => (
                                            <Badge key={skill} variant="outline" className="border-2">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Frameworks</div>
                                    <div className="flex flex-wrap gap-2">
                                        {candidate.skills.frameworks.map(skill => (
                                            <Badge key={skill} variant="outline" className="border-2">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Tools</div>
                                    <div className="flex flex-wrap gap-2">
                                        {candidate.skills.tools.map(skill => (
                                            <Badge key={skill} variant="outline" className="border-2">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
