import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    Users,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Briefcase,
    Award,
    Search,
    Filter,
    Plus,
    Send,
    UserPlus,
    Building,
    TrendingUp,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

const prisma = new PrismaClient()

// Mock alumni data
const alumni = [
    {
        id: "1",
        name: "Robert Johnson",
        email: "r.johnson@email.com",
        phone: "+1 (555) 890-1234",
        position: "Senior Engineer",
        department: "Engineering",
        hiredDate: new Date("2024-01-15"),
        startDate: new Date("2024-02-01"),
        referrals: 3,
        location: "San Francisco, CA",
        skills: ["JavaScript", "React", "Node.js"],
        status: "active",
    },
    {
        id: "2",
        name: "Emily Rodriguez",
        email: "emily.r@email.com",
        phone: "+1 (555) 345-6789",
        position: "DevOps Engineer",
        department: "Infrastructure",
        hiredDate: new Date("2023-12-10"),
        startDate: new Date("2024-01-15"),
        referrals: 5,
        location: "Austin, TX",
        skills: ["AWS", "Docker", "Kubernetes"],
        status: "active",
    },
    {
        id: "3",
        name: "Rachel Green",
        email: "r.green@email.com",
        phone: "+1 (555) 333-4444",
        position: "UI/UX Designer",
        department: "Design",
        hiredDate: new Date("2023-11-20"),
        startDate: new Date("2024-01-10"),
        referrals: 2,
        location: "New York, NY",
        skills: ["Figma", "UI Design", "UX Research"],
        status: "active",
    },
    {
        id: "4",
        name: "Mark Stevens",
        email: "m.stevens@email.com",
        phone: "+1 (555) 111-2222",
        position: "DevOps Engineer",
        department: "Infrastructure",
        hiredDate: new Date("2023-10-15"),
        startDate: new Date("2024-01-15"),
        referrals: 4,
        location: "Seattle, WA",
        skills: ["Cloud", "CI/CD", "Terraform"],
        status: "active",
    },
]

const stats = {
    total: alumni.length,
    thisMonth: 2,
    totalReferrals: alumni.reduce((sum, a) => sum + a.referrals, 0),
    activeReferrers: alumni.filter(a => a.referrals > 0).length,
}

export default async function AlumniPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-end justify-between border-b-2 border-border pb-6">
                <div>
                    <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                        Alumni Network
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Manage hired candidates and track employee referrals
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
                    <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                        <Send className="h-5 w-5" />
                        Send Referral Request
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Alumni
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.total}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-primary/30 p-5 bg-primary/5 shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Hired This Month
                        </p>
                        <p className="text-3xl font-bold font-display text-primary">
                            {stats.thisMonth}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Referrals
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.totalReferrals}
                        </p>
                    </div>
                </div>
                <div className="border-2 border-border p-5 bg-card shadow-editorial">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Active Referrers
                        </p>
                        <p className="text-3xl font-bold font-display text-editorial">
                            {stats.activeReferrers}
                        </p>
                    </div>
                </div>
            </div>

            {/* Alumni Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
                {alumni.map((alum) => (
                    <Card key={alum.id} className="border-2 shadow-editorial hover:shadow-editorial-lg transition-all group">
                        <CardContent className="p-6">
                            {/* Header */}
                            <div className="flex items-start gap-4 mb-4">
                                <Avatar className="h-16 w-16 border-2 border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-lg">
                                        {alum.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <div>
                                            <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                                                {alum.name}
                                            </h3>
                                            <p className="text-muted-foreground">{alum.position}</p>
                                        </div>
                                        <Badge className="bg-primary/10 border-2 border-primary text-primary font-semibold uppercase text-xs">
                                            {alum.status}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="outline" className="border-2 text-xs">
                                            <Building className="h-3 w-3 mr-1" />
                                            {alum.department}
                                        </Badge>
                                        {alum.referrals > 0 && (
                                            <Badge className="bg-emerald-50 border-2 border-emerald-500 text-emerald-700 text-xs font-bold">
                                                <UserPlus className="h-3 w-3 mr-1" />
                                                {alum.referrals} Referrals
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-2 mb-4 text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <span>{alum.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    <span>{alum.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>{alum.location}</span>
                                </div>
                            </div>

                            {/* Dates */}
                            <div className="flex gap-6 mb-4 text-sm p-3 bg-muted/30 border-2 border-border rounded-sm">
                                <div>
                                    <div className="text-xs text-muted-foreground mb-1">Hired</div>
                                    <div className="font-semibold">
                                        {alum.hiredDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground mb-1">Started</div>
                                    <div className="font-semibold">
                                        {alum.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </div>
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="mb-4">
                                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                    Key Skills
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {alum.skills.map(skill => (
                                        <Badge key={skill} variant="outline" className="border-2">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 pt-4 border-t-2 border-border">
                                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                                    <Send className="h-4 w-4" />
                                    Request Referral
                                </button>
                                <Link href={`/dashboard/alumni/${alum.id}`}>
                                    <button className="px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                                        View Profile
                                    </button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
