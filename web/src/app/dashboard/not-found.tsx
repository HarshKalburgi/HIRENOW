import Link from "next/link"
import { Home, ArrowLeft, FileQuestion } from "lucide-react"

export default function DashboardNotFound() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
            <div className="max-w-2xl w-full text-center">
                {/* Icon */}
                <div className="h-32 w-32 bg-muted/50 border-4 border-border rounded-full flex items-center justify-center mx-auto mb-8">
                    <FileQuestion className="h-16 w-16 text-muted-foreground" />
                </div>

                {/* Message */}
                <h2 className="font-display text-4xl font-bold mb-4 text-editorial">
                    Dashboard Page Not Found
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                    This dashboard page doesn't exist. You may have followed an incorrect link or the page has been removed.
                </p>

                {/* Actions */}
                <div className="flex items-center justify-center gap-4">
                    <Link href="/dashboard">
                        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Home className="h-5 w-5" />
                            Dashboard Home
                        </button>
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-6 py-3 border-2 border-border bg-background hover:bg-muted/50 font-semibold transition-colors rounded-sm"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Go Back
                    </button>
                </div>

                {/* Quick Links */}
                <div className="mt-12 p-6 border-2 border-border bg-card rounded-sm">
                    <div className="font-semibold mb-4">Quick Links</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <Link href="/dashboard/jobs">
                            <button className="w-full px-4 py-2 border-2 border-border hover:bg-muted/50 transition-colors rounded-sm text-sm font-medium">
                                Jobs
                            </button>
                        </Link>
                        <Link href="/dashboard/candidates">
                            <button className="w-full px-4 py-2 border-2 border-border hover:bg-muted/50 transition-colors rounded-sm text-sm font-medium">
                                Candidates
                            </button>
                        </Link>
                        <Link href="/dashboard/applications">
                            <button className="w-full px-4 py-2 border-2 border-border hover:bg-muted/50 transition-colors rounded-sm text-sm font-medium">
                                Applications
                            </button>
                        </Link>
                        <Link href="/dashboard/interviews">
                            <button className="w-full px-4 py-2 border-2 border-border hover:bg-muted/50 transition-colors rounded-sm text-sm font-medium">
                                Interviews
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
