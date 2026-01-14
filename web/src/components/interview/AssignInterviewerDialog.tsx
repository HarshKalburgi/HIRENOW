"use client"

import { useState } from "react"
import { Search, UserCheck, Mail, Briefcase, Star, CheckCircle2 } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

// Mock data - Replace with real API data
const availableInterviewers = [
    {
        id: "1",
        name: "John Smith",
        role: "Design Lead",
        department: "Product Design",
        availability: "Available Now",
        skills: ["UI/UX", "Product Strategy", "User Research"],
        interviewsCompleted: 45,
        avgRating: 4.8,
    },
    {
        id: "2",
        name: "Emily Brown",
        role: "Engineering Manager",
        department: "Engineering",
        availability: "Available Today",
        skills: ["Full Stack", "System Design", "Leadership"],
        interviewsCompleted: 62,
        avgRating: 4.9,
    },
    {
        id: "3",
        name: "David Wilson",
        role: "DevOps Lead",
        department: "Infrastructure",
        availability: "Available Tomorrow",
        skills: ["Cloud", "CI/CD", "Kubernetes"],
        interviewsCompleted: 38,
        avgRating: 4.7,
    },
    {
        id: "4",
        name: "Sarah Martinez",
        role: "VP Product",
        department: "Product",
        availability: "Available This Week",
        skills: ["Product Management", "Strategy", "Analytics"],
        interviewsCompleted: 28,
        avgRating: 4.9,
    },
    {
        id: "5",
        name: "Michael Davis",
        role: "Senior Engineer",
        department: "Engineering",
        availability: "Available Now",
        skills: ["Backend", "API Design", "Databases"],
        interviewsCompleted: 51,
        avgRating: 4.6,
    },
]

interface AssignInterviewerDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    candidateName: string
    candidatePosition: string
    onAssign?: (interviewerId: string) => void
}

export function AssignInterviewerDialog({
    open,
    onOpenChange,
    candidateName,
    candidatePosition,
    onAssign,
}: AssignInterviewerDialogProps) {
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedInterviewer, setSelectedInterviewer] = useState<string | null>(null)

    const filteredInterviewers = availableInterviewers.filter(interviewer =>
        interviewer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        interviewer.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        interviewer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
    )

    const handleAssign = () => {
        if (selectedInterviewer && onAssign) {
            onAssign(selectedInterviewer)
            onOpenChange(false)
            setSelectedInterviewer(null)
            setSearchQuery("")
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl border-2 max-h-[85vh] overflow-hidden flex flex-col">
                <DialogHeader className="border-b-2 border-border pb-4">
                    <DialogTitle className="font-display text-2xl">Assign Interviewer</DialogTitle>
                    <DialogDescription className="text-base">
                        Select an interviewer for <span className="font-semibold text-foreground">{candidateName}</span> ({candidatePosition})
                    </DialogDescription>
                </DialogHeader>

                {/* Search */}
                <div className="relative py-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name, role, or skills..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-11 border-2"
                    />
                </div>

                {/* Interviewers List */}
                <div className="flex-1 overflow-y-auto -mx-6 px-6">
                    <div className="space-y-3">
                        {filteredInterviewers.map((interviewer) => (
                            <button
                                key={interviewer.id}
                                onClick={() => setSelectedInterviewer(interviewer.id)}
                                className={`w-full p-4 border-2 rounded-sm text-left transition-all ${
                                    selectedInterviewer === interviewer.id
                                        ? "border-primary bg-primary/5"
                                        : "border-border bg-background hover:border-primary/50 hover:bg-muted/30"
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    {/* Avatar */}
                                    <Avatar className="h-12 w-12 border-2 border-border flex-shrink-0">
                                        <AvatarFallback className={`font-semibold ${
                                            selectedInterviewer === interviewer.id
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-primary/10 text-primary"
                                        }`}>
                                            {interviewer.name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                    </Avatar>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <div>
                                                <h4 className="font-semibold text-base mb-0.5">
                                                    {interviewer.name}
                                                </h4>
                                                <p className="text-sm text-muted-foreground">
                                                    {interviewer.role} · {interviewer.department}
                                                </p>
                                            </div>
                                            {selectedInterviewer === interviewer.id && (
                                                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                                            )}
                                        </div>

                                        {/* Stats */}
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                                            <span className="flex items-center gap-1">
                                                <UserCheck className="h-3.5 w-3.5" />
                                                {interviewer.interviewsCompleted} interviews
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                                {interviewer.avgRating}/5.0
                                            </span>
                                        </div>

                                        {/* Availability */}
                                        <Badge
                                            variant="outline"
                                            className="mb-2 border-2 text-xs font-semibold bg-primary/5 border-primary text-primary"
                                        >
                                            {interviewer.availability}
                                        </Badge>

                                        {/* Skills */}
                                        <div className="flex flex-wrap gap-1.5">
                                            {interviewer.skills.map((skill, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-0.5 text-xs font-medium bg-muted border border-border rounded-sm"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-border">
                    <button
                        onClick={() => onOpenChange(false)}
                        className="px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleAssign}
                        disabled={!selectedInterviewer}
                        className={`flex items-center gap-2 px-6 py-2.5 font-semibold transition-colors rounded-sm ${
                            selectedInterviewer
                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                : "bg-muted text-muted-foreground cursor-not-allowed"
                        }`}
                    >
                        <UserCheck className="h-4 w-4" />
                        Assign Interviewer
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
