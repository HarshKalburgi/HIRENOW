"use client"

import { useState, useEffect } from "react"
import {
    Video,
    VideoOff,
    Mic,
    MicOff,
    Monitor,
    MonitorOff,
    PhoneOff,
    Camera,
    Settings,
    Maximize2,
    Volume2,
    Circle,
    Activity,
    Eye,
    EyeOff,
    Users,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Clock,
    Star,
    FileText,
    Code2,
    MessageSquare,
    Brain,
    Play,
    Save,
    Send,
    Plus,
    Zap,
    TrendingUp,
    TrendingDown,
    Minus,
} from "lucide-react"
import { Card } from "@/components/ui/card"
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

type TabType = "resume" | "code" | "questions" | "ai"
type ProctoringStatus = "clear" | "warning" | "alert"

interface ProctoringMetric {
    id: string
    label: string
    status: ProctoringStatus
    value: string
    icon: any
}

interface AIInsight {
    id: string
    timestamp: string
    type: "positive" | "concern" | "suggestion"
    text: string
}

interface Question {
    id: string
    text: string
    type: "technical" | "behavioral"
    status: "pending" | "asked" | "skipped"
    aiSuggested?: boolean
}

export default function LiveInterviewPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState<TabType>("resume")
    const [isMuted, setIsMuted] = useState(false)
    const [isVideoOff, setIsVideoOff] = useState(false)
    const [isScreenSharing, setIsScreenSharing] = useState(false)
    const [isRecording, setIsRecording] = useState(true)
    const [interviewTime, setInterviewTime] = useState(1847) // seconds
    const [selectedLanguage, setSelectedLanguage] = useState("javascript")
    const [code, setCode] = useState(`function reverseString(str) {
  // Candidate is typing...
  return str.split('').reverse().join('');
}

// Test
console.log(reverseString("hello"));`)

    // Mock data
    const candidateName = "Sarah Johnson"
    const candidatePosition = "Senior Full Stack Developer"
    const connectionQuality = "excellent"

    const [proctoringMetrics, setProctoringMetrics] = useState<ProctoringMetric[]>([
        { id: "face", label: "Face Detection", status: "clear", value: "Active", icon: Eye },
        { id: "multi", label: "Multiple Faces", status: "clear", value: "None", icon: Users },
        { id: "switch", label: "Tab Switches", status: "warning", value: "2 detected", icon: Monitor },
        { id: "copy", label: "Copy/Paste", status: "clear", value: "None", icon: FileText },
    ])

    const [aiInsights, setAiInsights] = useState<AIInsight[]>([
        { id: "1", timestamp: "14:23", type: "positive", text: "Strong problem-solving approach demonstrated" },
        { id: "2", timestamp: "15:12", type: "concern", text: "Hesitation on async/await concepts" },
        { id: "3", timestamp: "16:45", type: "suggestion", text: "Ask about Promise.all() usage" },
    ])

    const [questions, setQuestions] = useState<Question[]>([
        { id: "q1", text: "Explain the difference between let, const, and var", type: "technical", status: "asked" },
        { id: "q2", text: "Describe your experience with React hooks", type: "technical", status: "asked" },
        { id: "q3", text: "How do you handle state management in large applications?", type: "technical", status: "pending" },
        { id: "q4", text: "Can you explain async/await vs Promises?", type: "technical", status: "pending", aiSuggested: true },
        { id: "q5", text: "Tell me about a challenging project you worked on", type: "behavioral", status: "pending" },
    ])

    const [confidenceScore, setConfidenceScore] = useState(78)
    const [technicalDepth, setTechnicalDepth] = useState(72)
    const [communicationScore, setCommunicationScore] = useState(85)

    // Timer
    useEffect(() => {
        const interval = setInterval(() => {
            setInterviewTime(prev => prev + 1)
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const getStatusColor = (status: ProctoringStatus) => {
        switch (status) {
            case "clear": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/30"
            case "warning": return "text-amber-500 bg-amber-500/10 border-amber-500/30"
            case "alert": return "text-red-500 bg-red-500/10 border-red-500/30"
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-emerald-500"
        if (score >= 60) return "text-amber-500"
        return "text-red-500"
    }

    return (
        <div className="h-screen bg-[#0A0A0A] text-white flex flex-col overflow-hidden">
            {/* Top Control Bar */}
            <div className="h-16 bg-[#1A1A1A] border-b-2 border-[#2A2A2A] flex items-center justify-between px-6">
                {/* Left: Candidate Info */}
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/20 border-2 border-primary flex items-center justify-center rounded-sm">
                        <Video className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <div className="font-display font-bold text-lg leading-tight">{candidateName}</div>
                        <div className="text-xs text-gray-400">{candidatePosition}</div>
                    </div>
                    <Badge className="bg-emerald-500/10 border-2 border-emerald-500/30 text-emerald-500">
                        LIVE
                    </Badge>
                    {isRecording && (
                        <div className="flex items-center gap-2 text-xs text-red-400">
                            <Circle className="h-3 w-3 fill-red-500 animate-pulse" />
                            Recording
                        </div>
                    )}
                </div>

                {/* Center: Timer */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="font-mono text-xl font-bold">{formatTime(interviewTime)}</span>
                    </div>
                    <div className="h-6 w-px bg-gray-700" />
                    <div className="flex items-center gap-2">
                        <Activity className={`h-4 w-4 ${connectionQuality === 'excellent' ? 'text-emerald-500' : 'text-amber-500'}`} />
                        <span className="text-sm text-gray-400 capitalize">{connectionQuality}</span>
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border-2 border-gray-700 bg-[#2A2A2A] hover:bg-[#3A3A3A] transition-colors rounded-sm text-sm font-medium">
                        <Save className="h-4 w-4" />
                        Save Progress
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 bg-primary text-white font-semibold hover:bg-primary/90 transition-colors rounded-sm">
                        <Send className="h-4 w-4" />
                        End & Submit
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Column: Video + AI Monitoring */}
                <div className="w-96 flex flex-col border-r-2 border-[#2A2A2A]">
                    {/* Video Feeds */}
                    <div className="p-4 space-y-3 border-b-2 border-[#2A2A2A]">
                        {/* Candidate Video (Large) */}
                        <div className="relative aspect-video bg-[#1A1A1A] border-2 border-gray-700 rounded-sm overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="h-24 w-24 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-3">
                                        <span className="text-3xl font-display font-bold text-primary">SJ</span>
                                    </div>
                                    <div className="text-sm font-medium">{candidateName}</div>
                                    <div className="text-xs text-gray-400">Candidate</div>
                                </div>
                            </div>
                            <div className="absolute top-2 right-2 flex gap-2">
                                <button className="h-8 w-8 bg-black/50 backdrop-blur border border-gray-600 rounded-sm flex items-center justify-center hover:bg-black/70 transition-colors">
                                    <Maximize2 className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="absolute bottom-2 left-2 flex gap-2">
                                <Badge className="bg-black/50 backdrop-blur border border-emerald-500/50 text-emerald-400 text-xs">
                                    Video: ON
                                </Badge>
                                <Badge className="bg-black/50 backdrop-blur border border-emerald-500/50 text-emerald-400 text-xs">
                                    Audio: ON
                                </Badge>
                            </div>
                        </div>

                        {/* Interviewer Video (Small) */}
                        <div className="relative aspect-video bg-[#1A1A1A] border-2 border-gray-700 rounded-sm overflow-hidden h-24">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="h-10 w-10 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-1">
                                        <span className="text-sm font-display font-bold text-primary">JD</span>
                                    </div>
                                    <div className="text-xs font-medium">You (Interviewer)</div>
                                </div>
                            </div>
                        </div>

                        {/* Video Controls */}
                        <div className="flex items-center justify-center gap-2 pt-2">
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className={`h-10 w-10 flex items-center justify-center rounded-sm border-2 transition-colors ${
                                    isMuted
                                        ? "bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30"
                                        : "bg-[#2A2A2A] border-gray-700 hover:bg-[#3A3A3A]"
                                }`}
                            >
                                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                            </button>
                            <button
                                onClick={() => setIsVideoOff(!isVideoOff)}
                                className={`h-10 w-10 flex items-center justify-center rounded-sm border-2 transition-colors ${
                                    isVideoOff
                                        ? "bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30"
                                        : "bg-[#2A2A2A] border-gray-700 hover:bg-[#3A3A3A]"
                                }`}
                            >
                                {isVideoOff ? <VideoOff className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
                            </button>
                            <button
                                onClick={() => setIsScreenSharing(!isScreenSharing)}
                                className={`h-10 w-10 flex items-center justify-center rounded-sm border-2 transition-colors ${
                                    isScreenSharing
                                        ? "bg-primary/20 border-primary/50 text-primary hover:bg-primary/30"
                                        : "bg-[#2A2A2A] border-gray-700 hover:bg-[#3A3A3A]"
                                }`}
                            >
                                {isScreenSharing ? <MonitorOff className="h-5 w-5" /> : <Monitor className="h-5 w-5" />}
                            </button>
                            <button className="h-10 w-10 flex items-center justify-center rounded-sm border-2 bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30 transition-colors">
                                <PhoneOff className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* AI Monitoring Panel */}
                    <div className="flex-1 overflow-y-auto">
                        <div className="p-4 space-y-4">
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Brain className="h-5 w-5 text-primary" />
                                    <span className="font-semibold text-sm">AI Monitoring</span>
                                </div>
                                <Badge className="bg-primary/10 border border-primary/30 text-primary text-xs">
                                    Active
                                </Badge>
                            </div>

                            {/* Proctoring Metrics */}
                            <div className="space-y-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                    Proctoring Status
                                </div>
                                {proctoringMetrics.map(metric => {
                                    const Icon = metric.icon
                                    return (
                                        <div
                                            key={metric.id}
                                            className={`p-3 border-2 rounded-sm ${getStatusColor(metric.status)}`}
                                        >
                                            <div className="flex items-center gap-2 mb-1">
                                                <Icon className="h-4 w-4" />
                                                <span className="text-sm font-medium">{metric.label}</span>
                                            </div>
                                            <div className="text-xs opacity-80">{metric.value}</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Analysis Scores */}
                            <div className="space-y-3 pt-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                    Live Analysis
                                </div>

                                {/* Confidence Score */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Confidence</span>
                                        <span className={`text-sm font-bold font-mono ${getScoreColor(confidenceScore)}`}>
                                            {confidenceScore}%
                                        </span>
                                    </div>
                                    <div className="h-2 bg-[#2A2A2A] border border-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                                            style={{ width: `${confidenceScore}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Technical Depth */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Technical Depth</span>
                                        <span className={`text-sm font-bold font-mono ${getScoreColor(technicalDepth)}`}>
                                            {technicalDepth}%
                                        </span>
                                    </div>
                                    <div className="h-2 bg-[#2A2A2A] border border-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                                            style={{ width: `${technicalDepth}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Communication */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium">Communication</span>
                                        <span className={`text-sm font-bold font-mono ${getScoreColor(communicationScore)}`}>
                                            {communicationScore}%
                                        </span>
                                    </div>
                                    <div className="h-2 bg-[#2A2A2A] border border-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
                                            style={{ width: `${communicationScore}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Recent AI Insights */}
                            <div className="space-y-2 pt-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                    AI Insights
                                </div>
                                {aiInsights.slice(0, 3).map(insight => (
                                    <div
                                        key={insight.id}
                                        className={`p-3 border-2 rounded-sm ${
                                            insight.type === "positive"
                                                ? "bg-emerald-500/10 border-emerald-500/30"
                                                : insight.type === "concern"
                                                ? "bg-amber-500/10 border-amber-500/30"
                                                : "bg-blue-500/10 border-blue-500/30"
                                        }`}
                                    >
                                        <div className="flex items-start gap-2">
                                            <span className="text-xs text-gray-400 font-mono">{insight.timestamp}</span>
                                            <span className="text-xs flex-1">{insight.text}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area: Tabs */}
                <div className="flex-1 flex flex-col">
                    {/* Tab Navigation */}
                    <div className="h-14 bg-[#1A1A1A] border-b-2 border-[#2A2A2A] flex items-center px-4 gap-2">
                        <button
                            onClick={() => setActiveTab("resume")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${
                                activeTab === "resume"
                                    ? "bg-primary text-white"
                                    : "bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]"
                            }`}
                        >
                            <FileText className="h-4 w-4" />
                            <span className="text-sm font-medium">Resume</span>
                        </button>
                        <button
                            onClick={() => setActiveTab("code")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${
                                activeTab === "code"
                                    ? "bg-primary text-white"
                                    : "bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]"
                            }`}
                        >
                            <Code2 className="h-4 w-4" />
                            <span className="text-sm font-medium">Code Arena</span>
                            <Badge className="bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
                                Live
                            </Badge>
                        </button>
                        <button
                            onClick={() => setActiveTab("questions")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${
                                activeTab === "questions"
                                    ? "bg-primary text-white"
                                    : "bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]"
                            }`}
                        >
                            <MessageSquare className="h-4 w-4" />
                            <span className="text-sm font-medium">Questions</span>
                            <Badge className="bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs">
                                {questions.filter(q => q.aiSuggested && q.status === "pending").length} AI
                            </Badge>
                        </button>
                        <button
                            onClick={() => setActiveTab("ai")}
                            className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${
                                activeTab === "ai"
                                    ? "bg-primary text-white"
                                    : "bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]"
                            }`}
                        >
                            <Brain className="h-4 w-4" />
                            <span className="text-sm font-medium">AI Assistant</span>
                        </button>
                    </div>

                    {/* Tab Content */}
                    <div className="flex-1 overflow-hidden">
                        {/* Resume Tab */}
                        {activeTab === "resume" && (
                            <div className="h-full overflow-y-auto bg-[#0A0A0A] p-6">
                                <div className="max-w-4xl mx-auto">
                                    <div className="bg-white text-black p-8 rounded-sm shadow-2xl">
                                        <div className="border-b-4 border-primary pb-6 mb-6">
                                            <h1 className="font-display text-4xl font-bold mb-2">{candidateName}</h1>
                                            <p className="text-xl text-gray-600">{candidatePosition}</p>
                                            <div className="flex gap-4 mt-4 text-sm text-gray-600">
                                                <span>sarah.j@email.com</span>
                                                <span>•</span>
                                                <span>+1 (555) 123-4567</span>
                                                <span>•</span>
                                                <span>San Francisco, CA</span>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <div>
                                                <h2 className="font-display text-2xl font-bold mb-3 text-primary">Experience</h2>
                                                <div className="space-y-4">
                                                    <div className="border-l-4 border-primary pl-4">
                                                        <h3 className="font-bold text-lg">Senior Software Engineer</h3>
                                                        <p className="text-gray-600">TechCorp Inc. • 2021 - Present</p>
                                                        <ul className="mt-2 space-y-1 text-sm">
                                                            <li>• Led development of microservices architecture serving 10M+ users</li>
                                                            <li>• Implemented CI/CD pipelines reducing deployment time by 60%</li>
                                                            <li>• Mentored team of 5 junior developers</li>
                                                        </ul>
                                                    </div>
                                                    <div className="border-l-4 border-gray-300 pl-4">
                                                        <h3 className="font-bold text-lg">Full Stack Developer</h3>
                                                        <p className="text-gray-600">StartupXYZ • 2019 - 2021</p>
                                                        <ul className="mt-2 space-y-1 text-sm">
                                                            <li>• Built real-time collaboration features using WebSockets</li>
                                                            <li>• Optimized database queries improving performance by 40%</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <h2 className="font-display text-2xl font-bold mb-3 text-primary">Skills</h2>
                                                <div className="flex flex-wrap gap-2">
                                                    {["JavaScript", "TypeScript", "React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker", "Kubernetes", "GraphQL"].map(skill => (
                                                        <span key={skill} className="px-3 py-1 bg-primary/10 border border-primary text-primary rounded-sm text-sm font-medium">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h2 className="font-display text-2xl font-bold mb-3 text-primary">Education</h2>
                                                <div className="border-l-4 border-primary pl-4">
                                                    <h3 className="font-bold text-lg">Bachelor of Science in Computer Science</h3>
                                                    <p className="text-gray-600">University of California • 2015 - 2019</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Code Arena Tab */}
                        {activeTab === "code" && (
                            <div className="h-full flex flex-col">
                                {/* Code Editor Header */}
                                <div className="h-12 bg-[#1A1A1A] border-b-2 border-[#2A2A2A] flex items-center justify-between px-4">
                                    <div className="flex items-center gap-3">
                                        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                                            <SelectTrigger className="w-40 h-8 bg-[#2A2A2A] border-gray-700">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#1A1A1A] border-gray-700 text-white">
                                                <SelectItem value="javascript">JavaScript</SelectItem>
                                                <SelectItem value="python">Python</SelectItem>
                                                <SelectItem value="java">Java</SelectItem>
                                                <SelectItem value="cpp">C++</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Badge className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
                                            <Circle className="h-2 w-2 fill-emerald-500 mr-1" />
                                            Candidate typing...
                                        </Badge>
                                    </div>
                                    <button className="flex items-center gap-2 px-4 py-1.5 bg-primary hover:bg-primary/90 transition-colors rounded-sm text-sm font-medium">
                                        <Play className="h-3.5 w-3.5" />
                                        Run Code
                                    </button>
                                </div>

                                <div className="flex-1 flex overflow-hidden">
                                    {/* Code Editor */}
                                    <div className="flex-1 bg-[#1E1E1E]">
                                        <Textarea
                                            value={code}
                                            onChange={(e) => setCode(e.target.value)}
                                            className="w-full h-full bg-transparent border-0 font-mono text-sm p-4 resize-none focus-visible:ring-0"
                                            style={{ minHeight: '100%' }}
                                        />
                                    </div>

                                    {/* Test Cases / Output */}
                                    <div className="w-96 border-l-2 border-[#2A2A2A] bg-[#1A1A1A] overflow-y-auto">
                                        <div className="p-4 space-y-4">
                                            <div>
                                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                                    Test Cases
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="p-3 bg-[#0A0A0A] border-2 border-emerald-500/30 rounded-sm">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <span className="text-xs font-medium">Test Case 1</span>
                                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                                        </div>
                                                        <div className="text-xs space-y-1">
                                                            <div className="text-gray-400">Input: "hello"</div>
                                                            <div className="text-gray-400">Expected: "olleh"</div>
                                                            <div className="text-emerald-400">Output: "olleh"</div>
                                                        </div>
                                                    </div>
                                                    <div className="p-3 bg-[#0A0A0A] border-2 border-emerald-500/30 rounded-sm">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <span className="text-xs font-medium">Test Case 2</span>
                                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                                        </div>
                                                        <div className="text-xs space-y-1">
                                                            <div className="text-gray-400">Input: "world"</div>
                                                            <div className="text-gray-400">Expected: "dlrow"</div>
                                                            <div className="text-emerald-400">Output: "dlrow"</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                                    AI Code Analysis
                                                </div>
                                                <div className="p-3 bg-blue-500/10 border-2 border-blue-500/30 rounded-sm">
                                                    <div className="text-xs space-y-2">
                                                        <div className="flex items-start gap-2">
                                                            <Zap className="h-3.5 w-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                                                            <span className="text-blue-300">Clean solution with good time complexity O(n)</span>
                                                        </div>
                                                        <div className="flex items-start gap-2">
                                                            <TrendingUp className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                                            <span className="text-emerald-300">Good use of built-in methods</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Questions Tab */}
                        {activeTab === "questions" && (
                            <div className="h-full overflow-y-auto p-6">
                                <div className="max-w-4xl mx-auto space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h2 className="font-display text-2xl font-bold">Interview Questions</h2>
                                        <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 transition-colors rounded-sm text-sm font-medium">
                                            <Plus className="h-4 w-4" />
                                            Add Question
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {questions.map((question, idx) => (
                                            <div
                                                key={question.id}
                                                className={`p-4 border-2 rounded-sm transition-all ${
                                                    question.status === "asked"
                                                        ? "bg-emerald-500/5 border-emerald-500/30"
                                                        : question.status === "skipped"
                                                        ? "bg-gray-500/5 border-gray-500/30 opacity-50"
                                                        : "bg-[#1A1A1A] border-gray-700"
                                                }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="h-8 w-8 bg-[#2A2A2A] border-2 border-gray-700 rounded-sm flex items-center justify-center font-mono font-bold text-sm flex-shrink-0">
                                                        {idx + 1}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between gap-4 mb-2">
                                                            <p className="text-sm font-medium flex-1">{question.text}</p>
                                                            <div className="flex items-center gap-2">
                                                                {question.aiSuggested && (
                                                                    <Badge className="bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs">
                                                                        <Brain className="h-3 w-3 mr-1" />
                                                                        AI Suggested
                                                                    </Badge>
                                                                )}
                                                                <Badge className="bg-[#2A2A2A] border border-gray-700 text-gray-400 text-xs">
                                                                    {question.type}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                        {question.status === "pending" && (
                                                            <div className="flex gap-2 mt-3">
                                                                <button
                                                                    onClick={() => {
                                                                        setQuestions(questions.map(q =>
                                                                            q.id === question.id ? { ...q, status: "asked" } : q
                                                                        ))
                                                                    }}
                                                                    className="px-3 py-1.5 bg-primary hover:bg-primary/90 transition-colors rounded-sm text-xs font-medium"
                                                                >
                                                                    Mark as Asked
                                                                </button>
                                                                <button
                                                                    onClick={() => {
                                                                        setQuestions(questions.map(q =>
                                                                            q.id === question.id ? { ...q, status: "skipped" } : q
                                                                        ))
                                                                    }}
                                                                    className="px-3 py-1.5 bg-[#2A2A2A] border border-gray-700 hover:bg-[#3A3A3A] transition-colors rounded-sm text-xs font-medium"
                                                                >
                                                                    Skip
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* AI Assistant Tab */}
                        {activeTab === "ai" && (
                            <div className="h-full overflow-y-auto p-6">
                                <div className="max-w-4xl mx-auto space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h2 className="font-display text-2xl font-bold flex items-center gap-2">
                                            <Brain className="h-6 w-6 text-primary" />
                                            AI Assistant
                                        </h2>
                                    </div>

                                    {/* Live Transcript */}
                                    <div className="space-y-3">
                                        <div className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                                            Live Transcript
                                        </div>
                                        <div className="space-y-3 p-4 bg-[#1A1A1A] border-2 border-gray-700 rounded-sm max-h-96 overflow-y-auto">
                                            <div className="space-y-3">
                                                <div className="flex gap-3">
                                                    <span className="text-xs text-gray-500 font-mono">14:23</span>
                                                    <div>
                                                        <div className="text-xs font-semibold text-primary mb-1">Interviewer</div>
                                                        <p className="text-sm">Can you explain the difference between let, const, and var in JavaScript?</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3">
                                                    <span className="text-xs text-gray-500 font-mono">14:24</span>
                                                    <div>
                                                        <div className="text-xs font-semibold text-blue-400 mb-1">Candidate</div>
                                                        <p className="text-sm">Sure! Let and const were introduced in ES6. Var has function scope while let and const have block scope. The key difference between let and const is that const cannot be reassigned...</p>
                                                        <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-sm">
                                                            <div className="text-xs text-emerald-300 flex items-center gap-2">
                                                                <CheckCircle2 className="h-3 w-3" />
                                                                Strong answer - demonstrates ES6 knowledge
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3">
                                                    <span className="text-xs text-gray-500 font-mono">15:12</span>
                                                    <div>
                                                        <div className="text-xs font-semibold text-primary mb-1">Interviewer</div>
                                                        <p className="text-sm">What about async/await? How does it compare to Promises?</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3">
                                                    <span className="text-xs text-gray-500 font-mono">15:14</span>
                                                    <div>
                                                        <div className="text-xs font-semibold text-blue-400 mb-1">Candidate</div>
                                                        <p className="text-sm">Um, well... async/await is syntactic sugar over Promises. It makes asynchronous code look more synchronous...</p>
                                                        <div className="mt-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded-sm">
                                                            <div className="text-xs text-amber-300 flex items-center gap-2">
                                                                <AlertTriangle className="h-3 w-3" />
                                                                Hesitation detected - consider follow-up on Promise.all()
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* AI Recommendations */}
                                    <div className="space-y-3">
                                        <div className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                                            AI Recommendations
                                        </div>
                                        <div className="space-y-3">
                                            <div className="p-4 bg-blue-500/10 border-2 border-blue-500/30 rounded-sm">
                                                <div className="flex items-start gap-3">
                                                    <MessageSquare className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                                                    <div className="flex-1">
                                                        <div className="font-medium text-sm text-blue-300 mb-1">
                                                            Suggested Follow-up Question
                                                        </div>
                                                        <p className="text-sm text-gray-300">
                                                            "Can you explain how Promise.all() works and when you would use it?"
                                                        </p>
                                                        <button className="mt-3 px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 transition-colors rounded-sm text-xs font-medium">
                                                            Add to Questions
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-sm">
                                                <div className="flex items-start gap-3">
                                                    <TrendingUp className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                                    <div className="flex-1">
                                                        <div className="font-medium text-sm text-emerald-300 mb-1">
                                                            Strength Identified
                                                        </div>
                                                        <p className="text-sm text-gray-300">
                                                            Candidate demonstrates strong problem-solving approach and clean code practices
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-amber-500/10 border-2 border-amber-500/30 rounded-sm">
                                                <div className="flex items-start gap-3">
                                                    <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                                                    <div className="flex-1">
                                                        <div className="font-medium text-sm text-amber-300 mb-1">
                                                            Area to Probe
                                                        </div>
                                                        <p className="text-sm text-gray-300">
                                                            Consider deeper exploration of async patterns and error handling in asynchronous code
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar: Scorecard */}
                <div className="w-80 border-l-2 border-[#2A2A2A] bg-[#1A1A1A] overflow-y-auto">
                    <div className="p-4 space-y-4">
                        <div className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                            Interview Scorecard
                        </div>

                        {/* Overall Rating */}
                        <div className="p-4 bg-[#0A0A0A] border-2 border-primary/30 rounded-sm">
                            <div className="text-xs text-gray-400 mb-2">Overall Rating</div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(rating => (
                                    <button
                                        key={rating}
                                        className="flex-1 h-10 bg-[#2A2A2A] border-2 border-gray-700 hover:border-amber-500/50 hover:bg-amber-500/10 rounded-sm transition-colors flex items-center justify-center"
                                    >
                                        <Star className="h-5 w-5 text-gray-600" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Notes */}
                        <div>
                            <div className="text-xs text-gray-400 mb-2">Quick Notes</div>
                            <Textarea
                                placeholder="Add notes about the candidate..."
                                className="bg-[#0A0A0A] border-2 border-gray-700 text-sm min-h-32 resize-none"
                            />
                        </div>

                        {/* Evaluation Categories */}
                        <div className="space-y-3">
                            <div className="text-xs text-gray-400">Evaluation Categories</div>
                            {[
                                "Technical Skills",
                                "Problem Solving",
                                "Communication",
                                "Code Quality",
                                "Culture Fit",
                            ].map(category => (
                                <div key={category} className="p-3 bg-[#0A0A0A] border-2 border-gray-700 rounded-sm">
                                    <div className="text-sm font-medium mb-2">{category}</div>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map(rating => (
                                            <button
                                                key={rating}
                                                className="flex-1 h-8 bg-[#2A2A2A] border-2 border-gray-700 hover:border-primary/50 hover:bg-primary/10 rounded-sm transition-colors text-xs font-medium"
                                            >
                                                {rating}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
