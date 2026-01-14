import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Users,
  Wand2,
  Video,
  BarChart3,
  Briefcase,
  ShieldCheck,
  Zap,
  Globe2,
  BrainCircuit
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-white">H</span>
            </div>
            <span className="text-xl font-bold tracking-tight">HireNow</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Platform</Link>
            <Link href="#solutions" className="text-muted-foreground hover:text-foreground transition-colors">Solutions</Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#resources" className="text-muted-foreground hover:text-foreground transition-colors">Resources</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="hidden sm:flex">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          {/* Background Gradients */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -ml-[50%] h-[40rem] w-[80rem] -translate-x-1/2 rounded-[100%] bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[20rem] w-[50rem] bg-secondary/30 blur-3xl opacity-20" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          </div>

          <div className="container flex flex-col items-center text-center gap-8 z-10 relative">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              The Operating System for Modern Hiring
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-5xl bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70 leading-[1.1]">
              Discover, Evaluate, & Hire <br className="hidden lg:block" />
              <span className="text-primary">Top Talent 10x Faster</span>
            </h1>

            <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Consolidate your entire hiring stack—ATS, AI Assessments, Live Coding, and Video Interviews—into one unified, intelligent platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-8">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/25 rounded-full">
                  Start Hiring for Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg bg-background/50 backdrop-blur rounded-full">
                  Book a Live Demo
                </Button>
              </Link>
            </div>

            {/* Dashboard Mockup */}
            <div className="relative mt-20 w-full max-w-6xl mx-auto">
              <div className="rounded-xl border bg-background/50 shadow-2xl backdrop-blur-sm overflow-hidden p-2 ring-1 ring-white/10">
                <div className="rounded-lg bg-card border shadow-inner aspect-[16/9] flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5" />
                  <div className="text-center p-8 z-10">
                    <div className="inline-block p-4 rounded-full bg-primary/10 mb-6 group-hover:scale-110 transition-transform duration-500">
                      <BarChart3 className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground">Mission Control Center</h3>
                    <p className="mt-2 text-muted-foreground">Unified view of your entire talent pipeline</p>
                  </div>
                </div>
              </div>
              {/* Floating Cards (Decorative) */}
              <div className="absolute -left-12 top-20 p-4 rounded-xl bg-card border shadow-xl hidden lg:block animate-bounce duration-[3000ms]">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">JD</div>
                  <div>
                    <p className="font-semibold text-sm">John Doe</p>
                    <p className="text-xs text-muted-foreground">Offer Accepted 🎉</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-8 bottom-40 p-4 rounded-xl bg-card border shadow-xl hidden lg:block animate-bounce duration-[4000ms]">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">AI</div>
                  <div>
                    <p className="font-semibold text-sm">Score: 98/100</p>
                    <p className="text-xs text-muted-foreground">Top 1% Candidate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 1: ATS & Workflow */}
        <section id="features" className="py-24 bg-secondary/30">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Applicant Tracking System
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Streamline Your Workflow from <br /><span className="text-primary">Application to Offer</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Forget spreadsheets and clunky legacy software. Our modern ATS gives you visual pipelines, drag-and-drop management, and automated stage transitions.
                </p>
                <ul className="space-y-4">
                  {[
                    "Customizable Hiring Pipelines",
                    "Automated Email Sequences & Reminders",
                    "Collaborative Hiring Team Notes",
                    "Kanban & List Views"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="link" className="p-0 h-auto font-semibold text-primary">
                  Explore ATS Features <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="rounded-2xl border bg-card p-2 shadow-xl rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-[4/3] rounded-lg bg-secondary/50 flex items-center justify-center border border-dashed">
                  <span className="text-muted-foreground">ATS Interface Preview</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: AI Assessments */}
        <section className="py-24">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
              <div className="order-2 lg:order-1 rounded-2xl border bg-card p-2 shadow-xl -rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-[4/3] rounded-lg bg-secondary/50 flex items-center justify-center border border-dashed">
                  <span className="text-muted-foreground">Assessment Engine Preview</span>
                </div>
              </div>
              <div className="space-y-8 order-1 lg:order-2">
                <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  AI-Powered Assessments
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Evaluate Skills with <br /><span className="text-primary">Precision & Speed</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Go beyond the resume. Our built-in assessment engine tests technical skills, cognitive ability, and culture fit automatically.
                </p>
                <ul className="space-y-4">
                  {[
                    "Auto-Graded MCQ Tests",
                    "Proctoring with Tab-Switch Detection",
                    "AI Resume Screening & Ranking",
                    "Personality & Culture Fit Analysis"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 3: Coding Arena */}
        <section className="py-24 bg-secondary/30">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Code2 className="mr-2 h-4 w-4" />
                  Live Coding Arena
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  World-Class Technical Interviews <br /> in <span className="text-primary">One Browser Tab</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Replace HackerRank and Zoom with our integrated coding environment. Run code in real-time, pair program, and evaluate logic seamlessly.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-background border shadow-sm">
                    <Globe2 className="h-8 w-8 text-primary mb-2" />
                    <h4 className="font-semibold">20+ Languages</h4>
                    <p className="text-sm text-muted-foreground">Python, JS, Java, C++, Go & more.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border shadow-sm">
                    <Zap className="h-8 w-8 text-primary mb-2" />
                    <h4 className="font-semibold">Zero Latency</h4>
                    <p className="text-sm text-muted-foreground">Real-time collaboration syncing.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border bg-[#1e1e1e] p-4 shadow-2xl">
                <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-white/50 ml-2">main.py - HireNow IDE</span>
                </div>
                <div className="font-mono text-sm">
                  <div className="text-purple-400">def <span className="text-yellow-400">solve_problem</span>(input):</div>
                  <div className="text-gray-400 pl-4"># Write your solution here</div>
                  <div className="text-white pl-4">result = []</div>
                  <div className="text-purple-400 pl-4">for <span className="text-white">item</span> in <span className="text-white">input</span>:</div>
                  <div className="text-white pl-8">result.append(item * <span className="text-orange-400">2</span>)</div>
                  <div className="text-purple-400 pl-4">return <span className="text-white">result</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: Live Video & AI Intelligence */}
        <section className="py-24">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">AI-Assisted Video Interviews</h2>
              <p className="text-lg text-muted-foreground">
                Conduct structured interviews with AI that transcribes, summarizes, and provides real-time question suggestions based on the candidate's resume.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl border bg-card hover:shadow-lg transition-all">
                <Video className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Integrated HD Video</h3>
                <p className="text-muted-foreground">No third-party links. Conduct interviews directly within the platform with crystal clear WebRTC video.</p>
              </div>
              <div className="p-8 rounded-2xl border bg-card hover:shadow-lg transition-all">
                <Wand2 className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">AI Copilot</h3>
                <p className="text-muted-foreground">Get live suggestions for follow-up questions and bias alerts during the interview.</p>
              </div>
              <div className="p-8 rounded-2xl border bg-card hover:shadow-lg transition-all">
                <FileText className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Auto-Summaries</h3>
                <p className="text-muted-foreground">Instant interview notes, sentiment analysis, and scorecards generated immediately after the call.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section (Simple) */}
        <section id="pricing" className="py-24 bg-gradient-to-b from-secondary/30 to-background border-y">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground">Start for free, scale as you grow. No hidden fees.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="rounded-2xl border bg-card p-8 flex flex-col">
                <h3 className="text-lg font-semibold">Startup</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground ml-1">/mo</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">Perfect for earlystage teams.</p>
                <ul className="mt-8 space-y-4 text-sm flex-1">
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 1 Active Job</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 50 Candidates</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Basic ATS</li>
                </ul>
                <Button className="mt-8 w-full" variant="outline">Get Started</Button>
              </div>

              <div className="rounded-2xl border bg-card p-8 flex flex-col relative ring-2 ring-primary">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
                <h3 className="text-lg font-semibold">Growth</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-muted-foreground ml-1">/mo</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">For scaling companies.</p>
                <ul className="mt-8 space-y-4 text-sm flex-1">
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 10 Active Jobs</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Unlimited Candidates</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> AI Resume Parsing</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Coding Assessments</li>
                </ul>
                <Button className="mt-8 w-full">Start 14-Day Trial</Button>
              </div>

              <div className="rounded-2xl border bg-card p-8 flex flex-col">
                <h3 className="text-lg font-semibold">Enterprise</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">For large orgs & agencies.</p>
                <ul className="mt-8 space-y-4 text-sm flex-1">
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Unlimited Jobs</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> SSO & Audit Logs</li>
                  <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Dedicated Success Manager</li>
                </ul>
                <Button className="mt-8 w-full" variant="outline">Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24">
          <div className="container">
            <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-24 sm:px-12 sm:py-32 text-center text-primary-foreground">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
              <div className="relative max-w-3xl mx-auto space-y-8 z-10">
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Stop hiring the old way.</h2>
                <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                  Join 10,000+ recruiters who are hiring faster, fairer, and smarter with HireNow.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-medium text-primary shadow-xl">
                    Get Started for Free
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-secondary/20">
        <div className="container grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
                <span className="text-xs font-bold text-white">H</span>
              </div>
              <span className="text-lg font-bold">HireNow</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The unified hiring operating system for world-class teams.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">🐦</div>
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">💼</div>
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">📸</div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Applicant Tracking</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">AI Assessments</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Video Interviews</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Coding Arena</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Success Stories</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">API Documentation</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} HireNow Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Security</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FileText({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>
  )
}
