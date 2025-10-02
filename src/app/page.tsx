import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs"
import LeftSidebar from "@/components/left-sidebar"
import CenterFeed from "@/components/center-feed"
import RightSidebar from "@/components/right-sidebar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Show HomePage content only if user is signed in */}
      <SignedIn>
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_320px] gap-6">
            {/* Left Sidebar - Hidden on mobile, visible on lg+ */}
            <aside className="hidden lg:block">
              <LeftSidebar />
            </aside>

            {/* Center Feed - Always visible */}
            <main>
              <CenterFeed />
            </main>

            {/* Right Sidebar - Hidden on mobile and lg, visible on xl+ */}
            <aside className="hidden xl:block">
              <RightSidebar />
            </aside>
          </div>
        </div>
      </SignedIn>

      {/* Show SignIn component if user is not signed in */}
      <SignedOut>
        <div className="min-h-screen flex items-center justify-center">
          <SignIn
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
          />
        </div>
      </SignedOut>
    </div>
  )
}