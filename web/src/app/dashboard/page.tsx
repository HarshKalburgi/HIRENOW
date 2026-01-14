import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, FileText, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"

const stats = [
    {
        title: "Total Candidates",
        value: "1,284",
        change: "+12%",
        trend: "up",
        subtitle: "from last month",
        icon: Users,
        color: "emerald",
    },
    {
        title: "Active Jobs",
        value: "24",
        change: "+4",
        trend: "up",
        subtitle: "new this week",
        icon: Briefcase,
        color: "blue",
    },
    {
        title: "Applications",
        value: "542",
        change: "+8%",
        trend: "up",
        subtitle: "from last month",
        icon: FileText,
        color: "amber",
    },
    {
        title: "Hire Rate",
        value: "18%",
        change: "+2.4%",
        trend: "up",
        subtitle: "from last month",
        icon: TrendingUp,
        color: "purple",
    },
]

const recentApplications = [
    { name: "Sarah Johnson", role: "Senior Product Designer", time: "2 hours ago", status: "new" },
    { name: "Michael Chen", role: "Full Stack Developer", time: "5 hours ago", status: "screening" },
    { name: "Emily Rodriguez", role: "DevOps Engineer", time: "1 day ago", status: "interview" },
    { name: "David Park", role: "Data Scientist", time: "1 day ago", status: "new" },
    { name: "Jessica Williams", role: "Frontend Developer", time: "2 days ago", status: "screening" },
]

const upcomingInterviews = [
    { candidate: "Alex Thompson", role: "Software Engineer", time: "10:00 AM", duration: "1h", status: "confirmed" },
    { candidate: "Maria Garcia", role: "Product Manager", time: "2:00 PM", duration: "45m", status: "confirmed" },
    { candidate: "James Wilson", role: "UI/UX Designer", time: "4:00 PM", duration: "1h", status: "pending" },
]

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="border-b-2 border-border pb-6">
                <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                    Dashboard
                </h1>
                <p className="text-muted-foreground text-lg">
                    Complete overview of your hiring pipeline and team activity
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Card key={i} className="border-2 shadow-editorial hover:shadow-editorial-lg transition-all duration-200 group">
                        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                    {stat.title}
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold font-display text-editorial">
                                        {stat.value}
                                    </span>
                                </div>
                            </div>
                            <div className={`p-3 rounded-sm bg-${stat.color}-50 dark:bg-${stat.color}-950`}>
                                <stat.icon className={`h-6 w-6 text-primary`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-sm">
                                {stat.trend === "up" ? (
                                    <span className="flex items-center gap-1 text-primary font-semibold">
                                        <ArrowUpRight className="h-4 w-4" />
                                        {stat.change}
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-destructive font-semibold">
                                        <ArrowDownRight className="h-4 w-4" />
                                        {stat.change}
                                    </span>
                                )}
                                <span className="text-muted-foreground">{stat.subtitle}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-7">
                {/* Recent Applications */}
                <Card className="lg:col-span-4 border-2 shadow-editorial">
                    <CardHeader className="border-b-2 border-border bg-muted/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="font-display text-2xl">Recent Applications</CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {recentApplications.length} new applications to review
                                </p>
                            </div>
                            <Link
                                href="/dashboard/applications"
                                className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                            >
                                View All
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y-2 divide-border">
                            {recentApplications.map((app, i) => (
                                <div
                                    key={i}
                                    className="p-4 hover:bg-muted/20 transition-colors cursor-pointer group"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-1">
                                            <p className="font-semibold group-hover:text-primary transition-colors">
                                                {app.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">{app.role}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-muted-foreground font-mono">
                                                {app.time}
                                            </span>
                                            <span
                                                className={`px-2 py-1 text-xs font-semibold uppercase tracking-wide border-2 ${
                                                    app.status === "new"
                                                        ? "bg-primary/10 border-primary text-primary"
                                                        : app.status === "screening"
                                                        ? "bg-amber-50 border-amber-500 text-amber-700"
                                                        : "bg-blue-50 border-blue-500 text-blue-700"
                                                }`}
                                            >
                                                {app.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Interviews */}
                <Card className="lg:col-span-3 border-2 shadow-editorial">
                    <CardHeader className="border-b-2 border-border bg-primary/5">
                        <div className="flex items-start justify-between">
                            <div>
                                <CardTitle className="font-display text-2xl">Today's Interviews</CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {upcomingInterviews.length} scheduled
                                </p>
                            </div>
                            <Clock className="h-5 w-5 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="space-y-6">
                            {upcomingInterviews.map((interview, i) => (
                                <div key={i} className="space-y-3 pb-6 border-b-2 border-border last:border-0 last:pb-0">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                {interview.candidate}
                                            </p>
                                            <p className="text-sm text-muted-foreground mt-0.5">
                                                {interview.role}
                                            </p>
                                        </div>
                                        {interview.status === "confirmed" ? (
                                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                                        ) : (
                                            <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0" />
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-mono font-semibold text-foreground">
                                            {interview.time}
                                        </span>
                                        <span className="text-xs text-muted-foreground font-mono">
                                            {interview.duration}
                                        </span>
                                    </div>
                                    <button className="w-full py-2 px-3 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-sm">
                                        Join Interview
                                    </button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
