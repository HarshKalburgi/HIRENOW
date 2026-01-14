import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Code2, FileText, Clock, Target, Users, Plus, Search, Filter, MoreVertical, Eye, Edit, Trash2, Copy } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock data
const assessments = [
    {
        id: "1",
        title: "Full Stack Developer Assessment",
        description: "Comprehensive evaluation covering JavaScript, React, Node.js, and databases",
        type: "technical",
        difficulty: "intermediate",
        duration: 90,
        totalQuestions: 25,
        totalPoints: 250,
        sections: 4,
        passPercentage: 70,
        completions: 145,
        avgScore: 68,
        status: "published",
        createdAt: new Date("2024-01-10"),
        job: "Full Stack Developer",
    },
    {
        id: "2",
        title: "JavaScript Fundamentals",
        description: "Core JavaScript concepts including ES6+, async programming, and data structures",
        type: "technical",
        difficulty: "beginner",
        duration: 45,
        totalQuestions: 15,
        totalPoints: 150,
        sections: 3,
        passPercentage: 60,
        completions: 234,
        avgScore: 72,
        status: "published",
        createdAt: new Date("2024-01-08"),
        job: "Frontend Developer",
    },
    {
        id: "3",
        title: "System Design & Architecture",
        description: "Advanced system design scenarios and architectural decision-making",
        type: "technical",
        difficulty: "hard",
        duration: 120,
        totalQuestions: 10,
        totalPoints: 300,
        sections: 2,
        passPercentage: 75,
        completions: 67,
        avgScore: 64,
        status: "published",
        createdAt: new Date("2024-01-05"),
        job: "Senior Engineer",
    },
    {
        id: "4",
        title: "React & Frontend Engineering",
        description: "React hooks, state management, performance optimization, and modern patterns",
        type: "technical",
        difficulty: "intermediate",
        duration: 60,
        totalQuestions: 18,
        totalPoints: 180,
        sections: 3,
        passPercentage: 65,
        completions: 0,
        avgScore: 0,
        status: "draft",
        createdAt: new Date("2024-01-15"),
        job: "Frontend Developer",
    },
]

const stats = {
    total: assessments.length,
    published: assessments.filter(a => a.status === "published").length,
    drafts: assessments.filter(a => a.status === "draft").length,
    totalCompletions: assessments.reduce((sum, a) => sum + a.completions, 0),
}

export default async function AssessmentsPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-end justify-between border-b-2 border-border pb-6">
                <div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                        Assessments
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Create and manage technical assessments for candidates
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
                    <Link href="/dashboard/assessments/create">
                        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Plus className="h-5 w-5" />
                            Create Assessment
                        </button>
                    </Link>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Assessments
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.total}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-primary/30 p-5 bg-primary/5 shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Published
                        </p>
                        <p className="text-3xl font-bold font-display text-primary">
                            {stats.published}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Drafts
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.drafts}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Completions
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.totalCompletions}
                        </p>
                    </div>
                </div>
            </div>

            {/* Assessments Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
                {assessments.map((assessment) => (
                    <Card key={assessment.id} className="border-2 shadow-editorial hover:shadow-editorial-lg transition-all group">
                        <CardContent className="p-6">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                                            {assessment.title}
                                        </h3>
                                        <Badge
                                            className={`font-semibold uppercase text-xs tracking-wide border-2 ${
                                                assessment.status === "published"
                                                    ? "bg-primary/10 border-primary text-primary"
                                                    : "bg-muted border-muted-foreground text-muted-foreground"
                                            }`}
                                        >
                                            {assessment.status}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">
                                        {assessment.description}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="border-2 text-xs">
                                            {assessment.job}
                                        </Badge>
                                        <Badge
                                            variant="outline"
                                            className={`border-2 text-xs ${
                                                assessment.difficulty === "beginner"
                                                    ? "border-blue-500 text-blue-700 bg-blue-50"
                                                    : assessment.difficulty === "intermediate"
                                                    ? "border-amber-500 text-amber-700 bg-amber-50"
                                                    : "border-red-500 text-red-700 bg-red-50"
                                            }`}
                                        >
                                            {assessment.difficulty}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-4 gap-4 mb-4 p-4 bg-muted/30 border-2 border-border rounded-sm">
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                                        <FileText className="h-3.5 w-3.5" />
                                        Questions
                                    </div>
                                    <div className="text-lg font-bold font-mono">{assessment.totalQuestions}</div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                                        <Target className="h-3.5 w-3.5" />
                                        Points
                                    </div>
                                    <div className="text-lg font-bold font-mono">{assessment.totalPoints}</div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        Duration
                                    </div>
                                    <div className="text-lg font-bold font-mono">{assessment.duration}m</div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                                        <Users className="h-3.5 w-3.5" />
                                        Completed
                                    </div>
                                    <div className="text-lg font-bold font-mono">{assessment.completions}</div>
                                </div>
                            </div>

                            {/* Performance */}
                            {assessment.status === "published" && assessment.completions > 0 && (
                                <div className="mb-4 p-3 bg-primary/5 border-2 border-primary/20 rounded-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                            Average Score
                                        </span>
                                        <span className="text-sm font-bold font-mono">
                                            {assessment.avgScore}%
                                        </span>
                                    </div>
                                    <div className="h-2 bg-muted border-2 border-border rounded-sm overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all"
                                            style={{ width: `${assessment.avgScore}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex items-center gap-2">
                                <Link href={`/dashboard/assessments/${assessment.id}`} className="flex-1">
                                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                        <Eye className="h-4 w-4" />
                                        View Details
                                    </button>
                                </Link>
                                <Link href={`/dashboard/assessments/${assessment.id}/edit`}>
                                    <button className="px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                        <Edit className="h-4 w-4" />
                                    </button>
                                </Link>
                                <button className="px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                    <Copy className="h-4 w-4" />
                                </button>
                                <button className="px-4 py-2.5 border-2 border-border bg-background hover:bg-destructive/10 hover:border-destructive text-muted-foreground hover:text-destructive font-medium transition-colors rounded-sm">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
