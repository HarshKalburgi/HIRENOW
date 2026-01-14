"use client"

import { useActionState } from "react"
import { createJob } from "@/actions/jobs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function NewJobPage() {
    const [state, action, pending] = useActionState(createJob, undefined)

    return (
        <div className="max-w-3xl mx-auto py-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Post a New Job</CardTitle>
                    <CardDescription>Fill in the details to attract the best talent.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={action} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Job Title</Label>
                            <Input id="title" name="title" placeholder="Software Engineer" required />
                            {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" placeholder="Remote / New York, NY" required />
                                {state?.errors?.location && <p className="text-sm text-destructive">{state.errors.location}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="type">Job Type</Label>
                                <Select name="type" defaultValue="Full-time">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Full-time">Full-time</SelectItem>
                                        <SelectItem value="Part-time">Part-time</SelectItem>
                                        <SelectItem value="Contract">Contract</SelectItem>
                                        <SelectItem value="Internship">Internship</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="salaryRange">Salary Range (Optional)</Label>
                            <Input id="salaryRange" name="salaryRange" placeholder="$100k - $150k" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Job Description</Label>
                            <Textarea
                                id="description"
                                name="description"
                                placeholder="Describe the role, requirements, and benefits..."
                                className="min-h-[200px]"
                                required
                            />
                            {state?.errors?.description && <p className="text-sm text-destructive">{state.errors.description}</p>}
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button type="submit" className="flex-1" disabled={pending}>
                                {pending ? "Posting..." : "Post Job"}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => window.history.back()}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
