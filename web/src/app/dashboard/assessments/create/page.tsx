"use client"

import { useState } from "react"
import {
    Plus,
    GripVertical,
    Trash2,
    Copy,
    Save,
    Eye,
    Send,
    ChevronDown,
    ChevronRight,
    FileText,
    Code2,
    CheckSquare,
    Settings,
    Clock,
    Target,
    Award,
    Briefcase,
    X,
    Check
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

// Types
type QuestionType = "mcq" | "coding"

interface MCQOption {
    id: string
    text: string
    isCorrect: boolean
}

interface TestCase {
    id: string
    input: string
    expectedOutput: string
}

interface Question {
    id: string
    type: QuestionType
    title: string
    points: number
    // MCQ specific
    options?: MCQOption[]
    multipleCorrect?: boolean
    explanation?: string
    // Coding specific
    language?: string
    starterCode?: string
    testCases?: TestCase[]
    timeLimit?: number
}

interface Section {
    id: string
    title: string
    description: string
    questions: Question[]
    isExpanded: boolean
}

// Mock data
const initialSections: Section[] = [
    {
        id: "sec-1",
        title: "JavaScript Fundamentals",
        description: "Core JavaScript concepts and syntax",
        isExpanded: true,
        questions: [
            {
                id: "q-1",
                type: "mcq",
                title: "What is the output of typeof null?",
                points: 5,
                options: [
                    { id: "opt-1", text: "'null'", isCorrect: false },
                    { id: "opt-2", text: "'object'", isCorrect: true },
                    { id: "opt-3", text: "'undefined'", isCorrect: false },
                    { id: "opt-4", text: "'number'", isCorrect: false },
                ],
                multipleCorrect: false,
                explanation: "This is a well-known JavaScript quirk where typeof null returns 'object'",
            },
            {
                id: "q-2",
                type: "coding",
                title: "Implement a function to reverse a string",
                points: 15,
                language: "javascript",
                starterCode: "function reverseString(str) {\n  // Your code here\n}",
                testCases: [
                    { id: "tc-1", input: "'hello'", expectedOutput: "'olleh'" },
                    { id: "tc-2", input: "'world'", expectedOutput: "'dlrow'" },
                ],
                timeLimit: 30,
            },
        ],
    },
]

export default function CreateAssessmentPage() {
    const [assessmentTitle, setAssessmentTitle] = useState("Full Stack Developer Assessment")
    const [assessmentDescription, setAssessmentDescription] = useState("Comprehensive evaluation of JavaScript, React, and Node.js skills")
    const [duration, setDuration] = useState("90")
    const [difficulty, setDifficulty] = useState("intermediate")
    const [passPercentage, setPassPercentage] = useState("70")
    const [selectedJob, setSelectedJob] = useState("job-1")

    const [sections, setSections] = useState<Section[]>(initialSections)
    const [selectedQuestion, setSelectedQuestion] = useState<{ sectionId: string; questionId: string } | null>({
        sectionId: "sec-1",
        questionId: "q-1"
    })
    const [showMetadata, setShowMetadata] = useState(false)

    // Calculate totals
    const totalQuestions = sections.reduce((sum, sec) => sum + sec.questions.length, 0)
    const totalPoints = sections.reduce((sum, sec) =>
        sum + sec.questions.reduce((qSum, q) => qSum + q.points, 0), 0
    )

    // Get current question being edited
    const currentQuestion = selectedQuestion
        ? sections.find(s => s.id === selectedQuestion.sectionId)?.questions.find(q => q.id === selectedQuestion.questionId)
        : null

    const toggleSection = (sectionId: string) => {
        setSections(sections.map(sec =>
            sec.id === sectionId ? { ...sec, isExpanded: !sec.isExpanded } : sec
        ))
    }

    const addSection = () => {
        const newSection: Section = {
            id: `sec-${Date.now()}`,
            title: "New Section",
            description: "Section description",
            questions: [],
            isExpanded: true,
        }
        setSections([...sections, newSection])
    }

    const addQuestion = (sectionId: string, type: QuestionType) => {
        const newQuestion: Question = type === "mcq"
            ? {
                id: `q-${Date.now()}`,
                type: "mcq",
                title: "New multiple choice question",
                points: 5,
                options: [
                    { id: `opt-${Date.now()}-1`, text: "Option A", isCorrect: false },
                    { id: `opt-${Date.now()}-2`, text: "Option B", isCorrect: false },
                    { id: `opt-${Date.now()}-3`, text: "Option C", isCorrect: false },
                    { id: `opt-${Date.now()}-4`, text: "Option D", isCorrect: false },
                ],
                multipleCorrect: false,
            }
            : {
                id: `q-${Date.now()}`,
                type: "coding",
                title: "New coding question",
                points: 15,
                language: "javascript",
                starterCode: "// Write your code here",
                testCases: [
                    { id: `tc-${Date.now()}-1`, input: "", expectedOutput: "" },
                ],
                timeLimit: 30,
            }

        setSections(sections.map(sec =>
            sec.id === sectionId
                ? { ...sec, questions: [...sec.questions, newQuestion] }
                : sec
        ))
        setSelectedQuestion({ sectionId, questionId: newQuestion.id })
    }

    const deleteQuestion = (sectionId: string, questionId: string) => {
        setSections(sections.map(sec =>
            sec.id === sectionId
                ? { ...sec, questions: sec.questions.filter(q => q.id !== questionId) }
                : sec
        ))
        if (selectedQuestion?.questionId === questionId) {
            setSelectedQuestion(null)
        }
    }

    const updateQuestion = (sectionId: string, questionId: string, updates: Partial<Question>) => {
        setSections(sections.map(sec =>
            sec.id === sectionId
                ? {
                    ...sec,
                    questions: sec.questions.map(q =>
                        q.id === questionId ? { ...q, ...updates } : q
                    )
                }
                : sec
        ))
    }

    return (
        <div className="h-[calc(100vh-5rem)] flex flex-col animate-fade-in">
            {/* Top Action Bar */}
            <div className="border-b-2 border-border bg-card px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Title and stats */}
                    <div className="flex items-center gap-6">
                        <div>
                            <h1 className="font-display text-2xl font-bold text-editorial mb-1">
                                {assessmentTitle || "Untitled Assessment"}
                            </h1>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <FileText className="h-4 w-4" />
                                    {totalQuestions} questions
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Target className="h-4 w-4" />
                                    {totalPoints} points
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4" />
                                    {duration} min
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowMetadata(!showMetadata)}
                            className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm"
                        >
                            <Settings className="h-4 w-4" />
                            Settings
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Eye className="h-4 w-4" />
                            Preview
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-border bg-background hover:bg-muted/50 font-medium transition-colors rounded-sm">
                            <Save className="h-4 w-4" />
                            Save Draft
                        </button>
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Send className="h-4 w-4" />
                            Publish
                        </button>
                    </div>
                </div>

                {/* Assessment Metadata Panel */}
                {showMetadata && (
                    <div className="mt-6 pt-6 border-t-2 border-border">
                        <div className="grid grid-cols-5 gap-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Assessment Title
                                </label>
                                <Input
                                    value={assessmentTitle}
                                    onChange={(e) => setAssessmentTitle(e.target.value)}
                                    className="h-10 border-2"
                                    placeholder="Enter title"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Duration (min)
                                </label>
                                <Input
                                    type="number"
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                    className="h-10 border-2"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Difficulty
                                </label>
                                <Select value={difficulty} onValueChange={setDifficulty}>
                                    <SelectTrigger className="h-10 border-2">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="border-2">
                                        <SelectItem value="easy">Easy</SelectItem>
                                        <SelectItem value="intermediate">Intermediate</SelectItem>
                                        <SelectItem value="hard">Hard</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Pass % Required
                                </label>
                                <Input
                                    type="number"
                                    value={passPercentage}
                                    onChange={(e) => setPassPercentage(e.target.value)}
                                    className="h-10 border-2"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Associated Job
                                </label>
                                <Select value={selectedJob} onValueChange={setSelectedJob}>
                                    <SelectTrigger className="h-10 border-2">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="border-2">
                                        <SelectItem value="job-1">Full Stack Developer</SelectItem>
                                        <SelectItem value="job-2">Frontend Engineer</SelectItem>
                                        <SelectItem value="job-3">Backend Engineer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content: Two Panel Layout */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Panel: Section/Question Tree */}
                <div className="w-96 border-r-2 border-border bg-muted/30 overflow-y-auto">
                    <div className="p-4 border-b-2 border-border bg-card">
                        <button
                            onClick={addSection}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm"
                        >
                            <Plus className="h-4 w-4" />
                            Add Section
                        </button>
                    </div>

                    <div className="p-4 space-y-3">
                        {sections.map((section, sectionIndex) => (
                            <div key={section.id} className="border-2 border-border bg-card rounded-sm overflow-hidden">
                                {/* Section Header */}
                                <div className="flex items-center gap-2 p-3 bg-muted/50 border-b-2 border-border">
                                    <button
                                        onClick={() => toggleSection(section.id)}
                                        className="text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {section.isExpanded ? (
                                            <ChevronDown className="h-4 w-4" />
                                        ) : (
                                            <ChevronRight className="h-4 w-4" />
                                        )}
                                    </button>
                                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                                    <div className="flex-1">
                                        <div className="font-semibold text-sm">
                                            Section {sectionIndex + 1}: {section.title}
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {section.questions.length} questions
                                        </div>
                                    </div>
                                </div>

                                {/* Questions List */}
                                {section.isExpanded && (
                                    <div className="p-2 space-y-2">
                                        {section.questions.map((question, qIndex) => (
                                            <button
                                                key={question.id}
                                                onClick={() => setSelectedQuestion({ sectionId: section.id, questionId: question.id })}
                                                className={`w-full text-left p-3 border-2 rounded-sm transition-all ${
                                                    selectedQuestion?.questionId === question.id
                                                        ? "border-primary bg-primary/5"
                                                        : "border-border bg-background hover:border-primary/50"
                                                }`}
                                            >
                                                <div className="flex items-start gap-2">
                                                    <GripVertical className="h-4 w-4 text-muted-foreground mt-0.5 cursor-move" />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            {question.type === "mcq" ? (
                                                                <CheckSquare className="h-3.5 w-3.5 text-blue-600" />
                                                            ) : (
                                                                <Code2 className="h-3.5 w-3.5 text-amber-600" />
                                                            )}
                                                            <span className="text-xs font-mono text-muted-foreground">
                                                                Q{qIndex + 1}
                                                            </span>
                                                            <Badge variant="outline" className="text-xs border-2">
                                                                {question.points}pts
                                                            </Badge>
                                                        </div>
                                                        <div className="text-sm font-medium truncate">
                                                            {question.title}
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            deleteQuestion(section.id, question.id)
                                                        }}
                                                        className="text-muted-foreground hover:text-destructive transition-colors"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            </button>
                                        ))}

                                        {/* Add Question Buttons */}
                                        <div className="flex gap-2 pt-2">
                                            <button
                                                onClick={() => addQuestion(section.id, "mcq")}
                                                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 text-sm font-medium transition-colors rounded-sm"
                                            >
                                                <CheckSquare className="h-3.5 w-3.5" />
                                                MCQ
                                            </button>
                                            <button
                                                onClick={() => addQuestion(section.id, "coding")}
                                                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 text-sm font-medium transition-colors rounded-sm"
                                            >
                                                <Code2 className="h-3.5 w-3.5" />
                                                Code
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Question Editor */}
                <div className="flex-1 overflow-y-auto bg-background">
                    {currentQuestion ? (
                        <div className="max-w-4xl mx-auto p-8">
                            {/* Question Header */}
                            <div className="mb-6 pb-6 border-b-2 border-border">
                                <div className="flex items-start gap-4 mb-4">
                                    {currentQuestion.type === "mcq" ? (
                                        <div className="h-12 w-12 bg-blue-50 border-2 border-blue-500 flex items-center justify-center rounded-sm">
                                            <CheckSquare className="h-6 w-6 text-blue-600" />
                                        </div>
                                    ) : (
                                        <div className="h-12 w-12 bg-amber-50 border-2 border-amber-500 flex items-center justify-center rounded-sm">
                                            <Code2 className="h-6 w-6 text-amber-600" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <Badge className="mb-2 text-xs font-semibold uppercase tracking-wider border-2">
                                            {currentQuestion.type === "mcq" ? "Multiple Choice" : "Coding Question"}
                                        </Badge>
                                        <Input
                                            value={currentQuestion.title}
                                            onChange={(e) => selectedQuestion && updateQuestion(
                                                selectedQuestion.sectionId,
                                                selectedQuestion.questionId,
                                                { title: e.target.value }
                                            )}
                                            className="text-xl font-semibold border-2 h-auto py-3"
                                            placeholder="Enter question title"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <label className="text-sm font-semibold text-muted-foreground">Points:</label>
                                        <Input
                                            type="number"
                                            value={currentQuestion.points}
                                            onChange={(e) => selectedQuestion && updateQuestion(
                                                selectedQuestion.sectionId,
                                                selectedQuestion.questionId,
                                                { points: parseInt(e.target.value) }
                                            )}
                                            className="w-20 h-9 border-2"
                                        />
                                    </div>
                                    {currentQuestion.type === "coding" && (
                                        <>
                                            <div className="flex items-center gap-2">
                                                <label className="text-sm font-semibold text-muted-foreground">Language:</label>
                                                <Select
                                                    value={currentQuestion.language}
                                                    onValueChange={(val) => selectedQuestion && updateQuestion(
                                                        selectedQuestion.sectionId,
                                                        selectedQuestion.questionId,
                                                        { language: val }
                                                    )}
                                                >
                                                    <SelectTrigger className="w-40 h-9 border-2">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent className="border-2">
                                                        <SelectItem value="javascript">JavaScript</SelectItem>
                                                        <SelectItem value="python">Python</SelectItem>
                                                        <SelectItem value="java">Java</SelectItem>
                                                        <SelectItem value="cpp">C++</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <label className="text-sm font-semibold text-muted-foreground">Time Limit:</label>
                                                <Input
                                                    type="number"
                                                    value={currentQuestion.timeLimit}
                                                    onChange={(e) => selectedQuestion && updateQuestion(
                                                        selectedQuestion.sectionId,
                                                        selectedQuestion.questionId,
                                                        { timeLimit: parseInt(e.target.value) }
                                                    )}
                                                    className="w-20 h-9 border-2"
                                                />
                                                <span className="text-sm text-muted-foreground">min</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* MCQ Editor */}
                            {currentQuestion.type === "mcq" && (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold mb-3">Options</label>
                                        <div className="space-y-3">
                                            {currentQuestion.options?.map((option, idx) => (
                                                <div key={option.id} className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => {
                                                            if (!selectedQuestion) return
                                                            const updatedOptions = currentQuestion.options?.map(opt =>
                                                                opt.id === option.id
                                                                    ? { ...opt, isCorrect: !opt.isCorrect }
                                                                    : currentQuestion.multipleCorrect ? opt : { ...opt, isCorrect: false }
                                                            )
                                                            updateQuestion(
                                                                selectedQuestion.sectionId,
                                                                selectedQuestion.questionId,
                                                                { options: updatedOptions }
                                                            )
                                                        }}
                                                        className={`h-10 w-10 flex items-center justify-center border-2 rounded-sm transition-all ${
                                                            option.isCorrect
                                                                ? "bg-primary border-primary text-primary-foreground"
                                                                : "border-border bg-background hover:border-primary/50"
                                                        }`}
                                                    >
                                                        {option.isCorrect && <Check className="h-5 w-5" />}
                                                    </button>
                                                    <div className="h-10 w-10 flex items-center justify-center border-2 border-border bg-muted/30 rounded-sm font-mono font-semibold">
                                                        {String.fromCharCode(65 + idx)}
                                                    </div>
                                                    <Input
                                                        value={option.text}
                                                        onChange={(e) => {
                                                            if (!selectedQuestion) return
                                                            const updatedOptions = currentQuestion.options?.map(opt =>
                                                                opt.id === option.id ? { ...opt, text: e.target.value } : opt
                                                            )
                                                            updateQuestion(
                                                                selectedQuestion.sectionId,
                                                                selectedQuestion.questionId,
                                                                { options: updatedOptions }
                                                            )
                                                        }}
                                                        className="flex-1 border-2 h-10"
                                                        placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-3">
                                            <input
                                                type="checkbox"
                                                checked={currentQuestion.multipleCorrect}
                                                onChange={(e) => selectedQuestion && updateQuestion(
                                                    selectedQuestion.sectionId,
                                                    selectedQuestion.questionId,
                                                    { multipleCorrect: e.target.checked }
                                                )}
                                                className="h-4 w-4 border-2 border-border rounded"
                                            />
                                            Allow multiple correct answers
                                        </label>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold mb-3">
                                            Explanation <span className="text-muted-foreground font-normal">(Optional)</span>
                                        </label>
                                        <Textarea
                                            value={currentQuestion.explanation || ""}
                                            onChange={(e) => selectedQuestion && updateQuestion(
                                                selectedQuestion.sectionId,
                                                selectedQuestion.questionId,
                                                { explanation: e.target.value }
                                            )}
                                            className="border-2 min-h-24"
                                            placeholder="Explain why this is the correct answer..."
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Coding Editor */}
                            {currentQuestion.type === "coding" && (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold mb-3">Problem Statement</label>
                                        <Textarea
                                            className="border-2 min-h-32 font-mono text-sm"
                                            placeholder="Describe the coding problem here..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold mb-3">Starter Code</label>
                                        <Textarea
                                            value={currentQuestion.starterCode}
                                            onChange={(e) => selectedQuestion && updateQuestion(
                                                selectedQuestion.sectionId,
                                                selectedQuestion.questionId,
                                                { starterCode: e.target.value }
                                            )}
                                            className="border-2 min-h-40 font-mono text-sm bg-muted/30"
                                            placeholder="// Starter code template"
                                        />
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className="text-sm font-semibold">Test Cases</label>
                                            <button className="flex items-center gap-2 px-3 py-1.5 border-2 border-border hover:bg-muted/50 text-sm font-medium transition-colors rounded-sm">
                                                <Plus className="h-3.5 w-3.5" />
                                                Add Test Case
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {currentQuestion.testCases?.map((testCase, idx) => (
                                                <div key={testCase.id} className="p-4 border-2 border-border bg-muted/20 rounded-sm">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <span className="text-sm font-semibold">Test Case {idx + 1}</span>
                                                        <button className="text-muted-foreground hover:text-destructive transition-colors">
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <div>
                                                            <label className="block text-xs font-semibold text-muted-foreground mb-2">Input</label>
                                                            <Input
                                                                value={testCase.input}
                                                                className="border-2 font-mono text-sm"
                                                                placeholder="e.g., 'hello'"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-xs font-semibold text-muted-foreground mb-2">Expected Output</label>
                                                            <Input
                                                                value={testCase.expectedOutput}
                                                                className="border-2 font-mono text-sm"
                                                                placeholder="e.g., 'olleh'"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center text-center p-8">
                            <div>
                                <div className="h-24 w-24 bg-muted/30 border-2 border-dashed border-border rounded-sm flex items-center justify-center mx-auto mb-4">
                                    <FileText className="h-12 w-12 text-muted-foreground" />
                                </div>
                                <h3 className="font-display text-xl font-semibold mb-2">No Question Selected</h3>
                                <p className="text-muted-foreground max-w-sm">
                                    Select a question from the left panel to edit, or create a new section and add questions.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
