"use client"

import { useState, useMemo } from "react"
import { FileText, User, Video, CheckCircle2, XCircle, Clock, Mail, Phone, Search, ChevronDown, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

// Mock jobs data
const jobs = [
    { id: "all", title: "All Jobs", applicationsCount: 11 },
    { id: "job-1", title: "Senior Full Stack Developer", applicationsCount: 4 },
    { id: "job-2", title: "Product Designer", applicationsCount: 3 },
    { id: "job-3", title: "DevOps Engineer", applicationsCount: 2 },
    { id: "job-4", title: "Data Scientist", applicationsCount: 1 },
    { id: "job-5", title: "Product Manager", applicationsCount: 1 },
]

// Mock data with job IDs
const applicationsByStage = {
    applied: [
        { id: "1", jobId: "job-4", candidateName: "David Park", position: "Data Scientist", appliedDate: "2 hours ago", resumeScore: 85, email: "d.park@email.com", phone: "+1 (555) 456-7890" },
        { id: "2", jobId: "job-2", candidateName: "Lisa Anderson", position: "UX Designer", appliedDate: "5 hours ago", resumeScore: 90, email: "l.anderson@email.com", phone: "+1 (555) 567-8901" },
        { id: "3", jobId: "job-1", candidateName: "Tom Wilson", position: "Backend Developer", appliedDate: "1 day ago", resumeScore: 78, email: "t.wilson@email.com", phone: "+1 (555) 678-9012" },
    ],
    screening: [
        { id: "4", jobId: "job-2", candidateName: "Sarah Johnson", position: "Product Designer", appliedDate: "2 days ago", resumeScore: 92, email: "sarah.j@email.com", phone: "+1 (555) 123-4567", screeningTest: "In Progress" },
        { id: "5", jobId: "job-1", candidateName: "Jessica Williams", position: "Frontend Developer", appliedDate: "3 days ago", resumeScore: 80, email: "j.williams@email.com", phone: "+1 (555) 567-8901", screeningTest: "Completed" },
    ],
    interview: [
        { id: "6", jobId: "job-1", candidateName: "Michael Chen", position: "Full Stack Developer", appliedDate: "5 days ago", resumeScore: 88, email: "m.chen@email.com", phone: "+1 (555) 234-5678", interviewScheduled: "Jan 20, 2:00 PM" },
        { id: "7", jobId: "job-5", candidateName: "Alex Thompson", position: "Product Manager", appliedDate: "1 week ago", resumeScore: 87, email: "a.thompson@email.com", phone: "+1 (555) 789-0123", interviewScheduled: "Jan 21, 10:00 AM" },
    ],
    offer: [
        { id: "8", jobId: "job-3", candidateName: "Emily Rodriguez", position: "DevOps Engineer", appliedDate: "2 weeks ago", resumeScore: 95, email: "emily.r@email.com", phone: "+1 (555) 345-6789", offerSent: "Jan 18" },
    ],
    hired: [
        { id: "9", jobId: "job-1", candidateName: "Robert Johnson", position: "Senior Engineer", appliedDate: "3 weeks ago", resumeScore: 93, email: "r.johnson@email.com", phone: "+1 (555) 890-1234", startDate: "Feb 1" },
        { id: "10", jobId: "job-3", candidateName: "Mark Stevens", position: "DevOps Engineer", appliedDate: "1 month ago", resumeScore: 91, email: "m.stevens@email.com", phone: "+1 (555) 111-2222", startDate: "Jan 15" },
        { id: "11", jobId: "job-2", candidateName: "Rachel Green", position: "UI/UX Designer", appliedDate: "1 month ago", resumeScore: 89, email: "r.green@email.com", phone: "+1 (555) 333-4444", startDate: "Jan 10" },
    ],
}

const stages = [
    { key: "applied", label: "New Applications", icon: FileText, color: "primary" },
    { key: "screening", label: "Screening", icon: Clock, color: "blue" },
    { key: "interview", label: "Interview", icon: Video, color: "amber" },
    { key: "offer", label: "Offer", icon: CheckCircle2, color: "emerald" },
    { key: "hired", label: "Hired", icon: User, color: "purple" },
]

export default function ApplicationsPage() {
    // State for selected job
    const [selectedJob, setSelectedJob] = useState<string>("all")

    // State for search queries per stage
    const [searchQueries, setSearchQueries] = useState<Record<string, string>>({
        applied: "",
        screening: "",
        interview: "",
        offer: "",
        hired: "",
    })

    // Filter applications by job
    const filterByJob = (applications: any[]) => {
        if (selectedJob === "all") return applications
        return applications.filter(app => app.jobId === selectedJob)
    }

    // Get filtered applications by stage
    const filteredApplicationsByStage = useMemo(() => ({
        applied: filterByJob(applicationsByStage.applied),
        screening: filterByJob(applicationsByStage.screening),
        interview: filterByJob(applicationsByStage.interview),
        offer: filterByJob(applicationsByStage.offer),
        hired: filterByJob(applicationsByStage.hired),
    }), [selectedJob])

    // Filter function for search
    const filterApplications = (applications: any[], query: string) => {
        if (!query.trim()) return applications

        const lowerQuery = query.toLowerCase()
        return applications.filter((app) =>
            app.candidateName.toLowerCase().includes(lowerQuery) ||
            app.position.toLowerCase().includes(lowerQuery) ||
            app.email.toLowerCase().includes(lowerQuery) ||
            app.phone.toLowerCase().includes(lowerQuery)
        )
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="border-b-2 border-border pb-6 space-y-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                            Application Pipeline
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Track and manage candidates through your hiring process
                        </p>
                    </div>
                    <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-2 border-2 border-border rounded-sm">
                        <span>Scroll horizontally →</span>
                    </div>
                </div>

                {/* Job Filter */}
                <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    <Select value={selectedJob} onValueChange={setSelectedJob}>
                        <SelectTrigger className="w-[400px] h-12 border-2 font-medium">
                            <SelectValue placeholder="Select a job" />
                        </SelectTrigger>
                        <SelectContent className="border-2">
                            {jobs.map((job) => (
                                <SelectItem key={job.id} value={job.id} className="cursor-pointer">
                                    <div className="flex items-center justify-between w-full">
                                        <span className="font-medium">{job.title}</span>
                                        <Badge variant="outline" className="ml-4 border-2">
                                            {job.applicationsCount} {job.applicationsCount === 1 ? 'application' : 'applications'}
                                        </Badge>
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Pipeline Kanban Board - Scrollable Container */}
            <div className="overflow-x-auto pb-4 -mx-6 px-6">
                <div className="flex gap-6 min-w-min">
                        {stages.map((stage) => {
                            const jobFilteredApps = filteredApplicationsByStage[stage.key as keyof typeof filteredApplicationsByStage]
                            const searchFilteredApps = filterApplications(jobFilteredApps, searchQueries[stage.key])
                            const Icon = stage.icon

                            return (
                                <div key={stage.key} className="flex-shrink-0 w-80">
                            {/* Column Header */}
                            <div className="mb-4 p-4 border-2 border-border bg-card shadow-editorial rounded-sm space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Icon className="h-5 w-5 text-primary" />
                                        <h3 className="font-semibold text-base">{stage.label}</h3>
                                    </div>
                                    <Badge className={`font-bold text-sm border-2 bg-${stage.color}-50 border-${stage.color}-500 text-${stage.color}-700`}>
                                        {searchFilteredApps.length}
                                    </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {searchFilteredApps.length} {searchFilteredApps.length === 1 ? 'candidate' : 'candidates'}
                                </p>

                                {/* Search Input */}
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                                    <Input
                                        type="search"
                                        placeholder="Search..."
                                        value={searchQueries[stage.key]}
                                        onChange={(e) => setSearchQueries(prev => ({ ...prev, [stage.key]: e.target.value }))}
                                        className="pl-8 h-9 text-xs border-2"
                                    />
                                </div>
                            </div>

                            {/* Applications in this stage */}
                            <div className="space-y-3">
                                {searchFilteredApps.length === 0 ? (
                                    <div className="p-8 text-center border-2 border-dashed border-border rounded-sm bg-muted/30">
                                        <p className="text-sm text-muted-foreground">
                                            {searchQueries[stage.key] || selectedJob !== "all" ? "No candidates found" : "No candidates in this stage"}
                                        </p>
                                    </div>
                                ) : (
                                    searchFilteredApps.map((app: any) => (
                                    <Card key={app.id} className="p-4 border-2 shadow-editorial hover:shadow-editorial-lg transition-all cursor-pointer group">
                                        {/* Candidate Info */}
                                        <div className="flex items-start gap-3 mb-3">
                                            <Avatar className="h-10 w-10 border-2 border-border flex-shrink-0">
                                                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                                                    {app.candidateName.split(' ').map((n: string) => n[0]).join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors mb-0.5 truncate">
                                                    {app.candidateName}
                                                </h4>
                                                <p className="text-xs text-muted-foreground truncate">{app.position}</p>
                                            </div>
                                        </div>

                                        {/* Resume Score */}
                                        <div className="mb-3">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-medium text-muted-foreground">Match Score</span>
                                                <span className="text-xs font-bold font-mono">{app.resumeScore}%</span>
                                            </div>
                                            <div className="h-1.5 bg-muted border border-border rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${app.resumeScore}%` }}
                                                />
                                            </div>
                                        </div>

                                        {/* Additional Info */}
                                        <div className="space-y-1.5 text-xs mb-3">
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <Mail className="h-3 w-3" />
                                                <span className="truncate">{app.email}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <Phone className="h-3 w-3" />
                                                <span>{app.phone}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <Clock className="h-3 w-3" />
                                                <span>Applied {app.appliedDate}</span>
                                            </div>
                                        </div>

                                        {/* Stage Specific Info */}
                                        {app.screeningTest && (
                                            <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded-sm">
                                                <p className="text-xs font-medium text-blue-700">
                                                    Test: {app.screeningTest}
                                                </p>
                                            </div>
                                        )}
                                        {app.interviewScheduled && (
                                            <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded-sm">
                                                <p className="text-xs font-medium text-amber-700">
                                                    Interview: {app.interviewScheduled}
                                                </p>
                                            </div>
                                        )}
                                        {app.offerSent && (
                                            <div className="mb-3 p-2 bg-emerald-50 border border-emerald-200 rounded-sm">
                                                <p className="text-xs font-medium text-emerald-700">
                                                    Offer Sent: {app.offerSent}
                                                </p>
                                            </div>
                                        )}
                                        {app.startDate && (
                                            <div className="mb-3 p-2 bg-purple-50 border border-purple-200 rounded-sm">
                                                <p className="text-xs font-medium text-purple-700">
                                                    Starts: {app.startDate}
                                                </p>
                                            </div>
                                        )}

                                        {/* Quick Actions */}
                                        <div className="flex gap-2">
                                            {stage.key === "applied" && (
                                                <>
                                                    <button className="flex-1 py-2 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-sm">
                                                        Review
                                                    </button>
                                                    <button className="py-2 px-3 text-xs font-medium border-2 border-border hover:bg-muted/50 transition-colors rounded-sm">
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                            {stage.key === "screening" && (
                                                <button className="flex-1 py-2 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-sm">
                                                    Schedule Interview
                                                </button>
                                            )}
                                            {stage.key === "interview" && (
                                                <>
                                                    <button className="flex-1 py-2 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-sm">
                                                        Assign Interviewer
                                                    </button>
                                                </>
                                            )}
                                            {stage.key === "offer" && (
                                                <button className="flex-1 py-2 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-sm">
                                                    Mark as Hired
                                                </button>
                                            )}
                                            {stage.key === "hired" && (
                                                <button className="flex-1 py-2 px-3 text-xs font-semibold bg-muted text-muted-foreground cursor-default rounded-sm">
                                                    <CheckCircle2 className="h-3 w-3 inline mr-1" />
                                                    Hired
                                                </button>
                                            )}
                                        </div>
                                    </Card>
                                ))
                                )}
                            </div>
                        </div>
                    )
                })}
                </div>
            </div>
        </div>
    )
}
