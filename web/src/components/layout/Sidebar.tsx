"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Briefcase, Users, FileText, Settings, LogOut, Code2, Video, BarChart3, UserPlus } from "lucide-react"
import { cn } from "@/lib/utils"
import { logout } from "@/actions/auth"

const sidebarSections = [
    {
        label: "Overview",
        items: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
            { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
        ]
    },
    {
        label: "Hiring",
        items: [
            { icon: Briefcase, label: "Jobs", href: "/dashboard/jobs" },
            { icon: Users, label: "Candidates", href: "/dashboard/candidates" },
            { icon: FileText, label: "Applications", href: "/dashboard/applications" },
        ]
    },
    {
        label: "Evaluation",
        items: [
            { icon: Code2, label: "Assessments", href: "/dashboard/assessments" },
            { icon: Video, label: "Interviews", href: "/dashboard/interviews" },
        ]
    },
    {
        label: "Manage",
        items: [
            { icon: UserPlus, label: "Alumni", href: "/dashboard/alumni" },
            { icon: Settings, label: "Settings", href: "/dashboard/settings" },
        ]
    }
]

export function DashboardSidebar() {
    const pathname = usePathname()

    return (
        <aside className="hidden w-72 border-r-2 border-border bg-sidebar md:flex flex-col h-screen sticky top-0">
            {/* Logo Header */}
            <div className="flex h-20 items-center border-b-2 border-border px-6">
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <div className="h-10 w-10 bg-primary flex items-center justify-center relative overflow-hidden">
                        <span className="text-primary-foreground font-display font-bold text-xl">H</span>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                    </div>
                    <span className="font-display font-bold text-2xl tracking-tight">HireNow</span>
                </Link>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-8 px-4">
                <nav className="space-y-8">
                    {sidebarSections.map((section, sectionIndex) => (
                        <div key={sectionIndex} className="space-y-2">
                            <div className="px-3 mb-3">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    {section.label}
                                </span>
                            </div>
                            <div className="space-y-1">
                                {section.items.map((item, itemIndex) => {
                                    const isActive = pathname === item.href
                                    return (
                                        <Link key={itemIndex} href={item.href}>
                                            <div
                                                className={cn(
                                                    "flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all relative group",
                                                    isActive
                                                        ? "bg-primary text-primary-foreground font-medium"
                                                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                                                )}
                                            >
                                                {isActive && (
                                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                                                )}
                                                <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                                <span className="text-sm">{item.label}</span>
                                            </div>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </nav>
            </div>

            {/* User Section */}
            <div className="border-t-2 border-border p-4 bg-sidebar-accent/30">
                <form action={logout}>
                    <button
                        type="submit"
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                    >
                        <LogOut className="h-5 w-5" />
                        <span>Sign Out</span>
                    </button>
                </form>
            </div>
        </aside>
    )
}
