import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    TrendingUp,
    TrendingDown,
    Users,
    Briefcase,
    Calendar,
    Clock,
    Target,
    Award,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const prisma = new PrismaClient()

// Mock analytics data
const analytics = {
    overview: {
        totalCandidates: { value: 1284, change: 12, trend: "up" },
        activeJobs: { value: 23, change: 3, trend: "up" },
        interviewsThisMonth: { value: 156, change: -8, trend: "down" },
        avgTimeToHire: { value: 18, change: -15, trend: "up" }, // days
    },

    hiringFunnel: [
        { stage: "Applied", count: 1284, percentage: 100 },
        { stage: "Screened", count: 856, percentage: 67 },
        { stage: "Interview", count: 342, percentage: 27 },
        { stage: "Offer", count: 89, percentage: 7 },
        { stage: "Hired", count: 67, percentage: 5 },
    ],

    topPerformingJobs: [
        { title: "Full Stack Developer", applications: 245, hires: 12, conversionRate: 4.9 },
        { title: "Product Designer", applications: 189, hires: 8, conversionRate: 4.2 },
        { title: "DevOps Engineer", applications: 156, hires: 6, conversionRate: 3.8 },
        { title: "Data Scientist", applications: 134, hires: 5, conversionRate: 3.7 },
    ],

    monthlyTrends: [
        { month: "Aug", applications: 98, interviews: 42, hires: 8 },
        { month: "Sep", applications: 112, interviews: 48, hires: 9 },
        { month: "Oct", applications: 134, interviews: 58, hires: 11 },
        { month: "Nov", applications: 145, interviews: 62, hires: 12 },
        { month: "Dec", applications: 167, interviews: 71, hires: 14 },
        { month: "Jan", applications: 189, interviews: 78, hires: 15 },
    ],

    sourceEffectiveness: [
        { source: "LinkedIn", applications: 456, quality: 87, hires: 28 },
        { source: "Indeed", applications: 342, quality: 72, hires: 18 },
        { source: "Referrals", applications: 234, quality: 94, hires: 24 },
        { source: "Company Website", applications: 189, quality: 81, hires: 15 },
        { source: "Other", applications: 123, quality: 65, hires: 8 },
    ],

    assessmentPerformance: {
        avgScore: 76,
        passRate: 68,
        avgTimeSpent: 42, // minutes
        totalCompleted: 856,
    },
}

export default async function AnalyticsPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="border-b-2 border-border pb-6">
                <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                    Analytics & Insights
                </h1>
                <p className="text-muted-foreground text-lg">
                    Track hiring performance and make data-driven decisions
                </p>
            </div>

            {/* Key Metrics */}
            <div className="grid gap-6 md:grid-cols-4">
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <Users className="h-8 w-8 text-primary" />
                            <Badge
                                className={`flex items-center gap-1 border-2 ${
                                    analytics.overview.totalCandidates.trend === "up"
                                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                                        : "bg-red-50 border-red-500 text-red-700"
                                }`}
                            >
                                {analytics.overview.totalCandidates.trend === "up" ? (
                                    <TrendingUp className="h-3 w-3" />
                                ) : (
                                    <TrendingDown className="h-3 w-3" />
                                )}
                                {Math.abs(analytics.overview.totalCandidates.change)}%
                            </Badge>
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial mb-1">
                            {analytics.overview.totalCandidates.value}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Candidates</div>
                    </CardContent>
                </Card>

                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <Briefcase className="h-8 w-8 text-primary" />
                            <Badge
                                className={`flex items-center gap-1 border-2 ${
                                    analytics.overview.activeJobs.trend === "up"
                                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                                        : "bg-red-50 border-red-500 text-red-700"
                                }`}
                            >
                                {analytics.overview.activeJobs.trend === "up" ? (
                                    <TrendingUp className="h-3 w-3" />
                                ) : (
                                    <TrendingDown className="h-3 w-3" />
                                )}
                                {Math.abs(analytics.overview.activeJobs.change)}%
                            </Badge>
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial mb-1">
                            {analytics.overview.activeJobs.value}
                        </div>
                        <div className="text-sm text-muted-foreground">Active Jobs</div>
                    </CardContent>
                </Card>

                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <Calendar className="h-8 w-8 text-primary" />
                            <Badge
                                className={`flex items-center gap-1 border-2 ${
                                    analytics.overview.interviewsThisMonth.trend === "up"
                                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                                        : "bg-red-50 border-red-500 text-red-700"
                                }`}
                            >
                                {analytics.overview.interviewsThisMonth.trend === "up" ? (
                                    <TrendingUp className="h-3 w-3" />
                                ) : (
                                    <TrendingDown className="h-3 w-3" />
                                )}
                                {Math.abs(analytics.overview.interviewsThisMonth.change)}%
                            </Badge>
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial mb-1">
                            {analytics.overview.interviewsThisMonth.value}
                        </div>
                        <div className="text-sm text-muted-foreground">Interviews This Month</div>
                    </CardContent>
                </Card>

                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <Clock className="h-8 w-8 text-primary" />
                            <Badge className="flex items-center gap-1 border-2 bg-emerald-50 border-emerald-500 text-emerald-700">
                                <TrendingUp className="h-3 w-3" />
                                {Math.abs(analytics.overview.avgTimeToHire.change)}%
                            </Badge>
                        </div>
                        <div className="text-3xl font-bold font-display text-editorial mb-1">
                            {analytics.overview.avgTimeToHire.value}d
                        </div>
                        <div className="text-sm text-muted-foreground">Avg Time to Hire</div>
                    </CardContent>
                </Card>
            </div>

            {/* Hiring Funnel */}
            <Card className="border-2 shadow-editorial">
                <CardContent className="p-6">
                    <h3 className="font-display text-2xl font-bold mb-6">Hiring Funnel</h3>
                    <div className="space-y-4">
                        {analytics.hiringFunnel.map((stage, index) => (
                            <div key={stage.stage}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold">{stage.stage}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl font-bold font-mono">{stage.count}</span>
                                        <Badge variant="outline" className="border-2 font-bold">
                                            {stage.percentage}%
                                        </Badge>
                                    </div>
                                </div>
                                <div className="h-3 bg-muted border-2 border-border rounded-sm overflow-hidden">
                                    <div
                                        className="h-full bg-primary transition-all"
                                        style={{ width: `${stage.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Top Performing Jobs */}
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <h3 className="font-display text-2xl font-bold mb-6">Top Performing Jobs</h3>
                        <div className="space-y-4">
                            {analytics.topPerformingJobs.map((job, index) => (
                                <div
                                    key={job.title}
                                    className="p-4 border-2 border-border bg-muted/30 rounded-sm"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-semibold">{job.title}</span>
                                        <Badge className="bg-primary/10 border-2 border-primary text-primary font-bold">
                                            {job.conversionRate}%
                                        </Badge>
                                    </div>
                                    <div className="flex gap-6 text-sm text-muted-foreground">
                                        <span>{job.applications} applications</span>
                                        <span>•</span>
                                        <span>{job.hires} hires</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Source Effectiveness */}
                <Card className="border-2 shadow-editorial">
                    <CardContent className="p-6">
                        <h3 className="font-display text-2xl font-bold mb-6">Source Effectiveness</h3>
                        <div className="space-y-4">
                            {analytics.sourceEffectiveness.map((source) => (
                                <div key={source.source} className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-semibold">{source.source}</span>
                                        <Badge className="bg-primary/10 border-2 border-primary text-primary font-bold">
                                            Quality: {source.quality}%
                                        </Badge>
                                    </div>
                                    <div className="flex gap-6 text-sm text-muted-foreground">
                                        <span>{source.applications} apps</span>
                                        <span>•</span>
                                        <span>{source.hires} hires</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Assessment Performance */}
            <Card className="border-2 shadow-editorial">
                <CardContent className="p-6">
                    <h3 className="font-display text-2xl font-bold mb-6">Assessment Performance</h3>
                    <div className="grid gap-6 md:grid-cols-4">
                        <div className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                            <div className="text-sm text-muted-foreground mb-2">Average Score</div>
                            <div className="text-3xl font-bold font-display text-editorial">
                                {analytics.assessmentPerformance.avgScore}%
                            </div>
                        </div>
                        <div className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                            <div className="text-sm text-muted-foreground mb-2">Pass Rate</div>
                            <div className="text-3xl font-bold font-display text-editorial">
                                {analytics.assessmentPerformance.passRate}%
                            </div>
                        </div>
                        <div className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                            <div className="text-sm text-muted-foreground mb-2">Avg Time Spent</div>
                            <div className="text-3xl font-bold font-display text-editorial">
                                {analytics.assessmentPerformance.avgTimeSpent}m
                            </div>
                        </div>
                        <div className="p-4 border-2 border-border bg-muted/30 rounded-sm">
                            <div className="text-sm text-muted-foreground mb-2">Total Completed</div>
                            <div className="text-3xl font-bold font-display text-editorial">
                                {analytics.assessmentPerformance.totalCompleted}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
