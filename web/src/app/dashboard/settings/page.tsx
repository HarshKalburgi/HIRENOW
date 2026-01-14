import { PrismaClient } from "@prisma/client"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    User,
    Building,
    Bell,
    Shield,
    CreditCard,
    Users,
    Mail,
    Globe,
    Key,
    Palette,
    Zap,
    Save,
    Check,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const prisma = new PrismaClient()

export default async function SettingsPage() {
    const session = await getSession()
    if (!session) redirect("/login")

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="border-b-2 border-border pb-6">
                <h1 className="font-display text-4xl font-bold tracking-tight text-editorial mb-2">
                    Settings
                </h1>
                <p className="text-muted-foreground text-lg">
                    Manage your account, organization, and platform preferences
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Sidebar Navigation */}
                <div className="space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-sm text-left">
                        <User className="h-5 w-5" />
                        Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <Building className="h-5 w-5" />
                        Organization
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <Users className="h-5 w-5" />
                        Team & Access
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <Bell className="h-5 w-5" />
                        Notifications
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <Zap className="h-5 w-5" />
                        Integrations
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <CreditCard className="h-5 w-5" />
                        Billing
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors rounded-sm text-left">
                        <Shield className="h-5 w-5" />
                        Security
                    </button>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Settings */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-display text-2xl font-bold">Profile Information</h3>
                                <Badge className="bg-primary/10 border-2 border-primary text-primary">
                                    <Check className="h-3 w-3 mr-1" />
                                    Verified
                                </Badge>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">First Name</label>
                                        <Input
                                            defaultValue="John"
                                            className="border-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-2">Last Name</label>
                                        <Input
                                            defaultValue="Doe"
                                            className="border-2"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Email</label>
                                    <Input
                                        type="email"
                                        defaultValue="john@hirenow.com"
                                        className="border-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Job Title</label>
                                    <Input
                                        defaultValue="HR Admin"
                                        className="border-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Bio</label>
                                    <Textarea
                                        defaultValue="Experienced HR professional with 5+ years in talent acquisition."
                                        className="border-2 min-h-24"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Organization Settings */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-6">Organization Details</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Company Name</label>
                                    <Input
                                        defaultValue="TechCorp Inc."
                                        className="border-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Industry</label>
                                    <Select defaultValue="technology">
                                        <SelectTrigger className="border-2">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="border-2">
                                            <SelectItem value="technology">Technology</SelectItem>
                                            <SelectItem value="finance">Finance</SelectItem>
                                            <SelectItem value="healthcare">Healthcare</SelectItem>
                                            <SelectItem value="retail">Retail</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Company Size</label>
                                    <Select defaultValue="51-200">
                                        <SelectTrigger className="border-2">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="border-2">
                                            <SelectItem value="1-10">1-10 employees</SelectItem>
                                            <SelectItem value="11-50">11-50 employees</SelectItem>
                                            <SelectItem value="51-200">51-200 employees</SelectItem>
                                            <SelectItem value="201-500">201-500 employees</SelectItem>
                                            <SelectItem value="500+">500+ employees</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Website</label>
                                    <Input
                                        type="url"
                                        defaultValue="https://techcorp.com"
                                        className="border-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-2">Location</label>
                                    <Input
                                        defaultValue="San Francisco, CA"
                                        className="border-2"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notification Preferences */}
                    <Card className="border-2 shadow-editorial">
                        <CardContent className="p-6">
                            <h3 className="font-display text-2xl font-bold mb-6">Notification Preferences</h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border-2 border-border rounded-sm">
                                    <div>
                                        <div className="font-semibold mb-1">New Applications</div>
                                        <div className="text-sm text-muted-foreground">
                                            Get notified when candidates apply to your jobs
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="h-5 w-5 border-2 border-border rounded"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 border-2 border-border rounded-sm">
                                    <div>
                                        <div className="font-semibold mb-1">Interview Reminders</div>
                                        <div className="text-sm text-muted-foreground">
                                            Receive reminders 30 minutes before interviews
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="h-5 w-5 border-2 border-border rounded"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 border-2 border-border rounded-sm">
                                    <div>
                                        <div className="font-semibold mb-1">Assessment Completions</div>
                                        <div className="text-sm text-muted-foreground">
                                            Know when candidates complete assessments
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="h-5 w-5 border-2 border-border rounded"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 border-2 border-border rounded-sm">
                                    <div>
                                        <div className="font-semibold mb-1">Weekly Reports</div>
                                        <div className="text-sm text-muted-foreground">
                                            Receive weekly hiring analytics and insights
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="h-5 w-5 border-2 border-border rounded"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Save Button */}
                    <div className="flex items-center justify-end gap-3">
                        <button className="px-6 py-3 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            Cancel
                        </button>
                        <button className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Save className="h-5 w-5" />
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
