import Link from "next/link"
import { Home, ArrowLeft, Search } from "lucide-react"

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="max-w-2xl w-full text-center">
                {/* 404 Display */}
                <div className="mb-8">
                    <h1 className="font-display text-[200px] font-bold leading-none text-editorial tracking-tighter">
                        404
                    </h1>
                    <div className="h-2 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
                </div>

                {/* Message */}
                <h2 className="font-display text-4xl font-bold mb-4 text-editorial">
                    Page Not Found
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>

                {/* Actions */}
                <div className="flex items-center justify-center gap-4">
                    <Link href="/">
                        <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-sm shadow-editorial">
                            <Home className="h-5 w-5" />
                            Go Home
                        </button>
                    </Link>
                    <Link href="/dashboard">
                        <button className="flex items-center gap-2 px-6 py-3 border-2 border-border bg-background hover:bg-muted/50 font-semibold transition-colors rounded-sm">
                            <ArrowLeft className="h-5 w-5" />
                            Back to Dashboard
                        </button>
                    </Link>
                </div>

                {/* Decorative Element */}
                <div className="mt-16 p-6 border-2 border-border bg-muted/30 rounded-sm">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground mb-2">
                        <Search className="h-5 w-5" />
                        <span className="font-semibold">Looking for something specific?</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Try using the navigation menu or search function to find what you need.
                    </p>
                </div>
            </div>
        </div>
    )
}
