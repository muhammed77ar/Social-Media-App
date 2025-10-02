import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  ImageIcon,
  Activity,
  Store,
  Calendar,
  FolderOpen,
  Video,
  Newspaper,
  GraduationCap,
  List,
  Settings,
} from "lucide-react"

const menuItems = [
  { icon: ImageIcon, label: "My Posts", href: "#" },
  { icon: Activity, label: "Activity", href: "#" },
  { icon: Store, label: "Marketplace", href: "#" },
  { icon: Calendar, label: "Events", href: "#" },
  { icon: FolderOpen, label: "Albums", href: "#" },
  { icon: Video, label: "Videos", href: "#" },
  { icon: Newspaper, label: "News", href: "#" },
  { icon: GraduationCap, label: "Courses", href: "#" },
  { icon: List, label: "Lists", href: "#" },
  { icon: Settings, label: "Settings", href: "#" },
]

export default function LeftSidebar() {
  return (
    <div className="space-y-4 sticky top-6">
      {/* Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src="https://images.pexels.com/photos/8285057/pexels-photo-8285057.jpeg" alt="Edward Gabriel May" />
                <AvatarFallback>EGM</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-red-500 flex items-center justify-center border-4 border-card">
                <span className="text-white text-xs">🎓</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Edward Gabriel May</h3>
              <p className="text-sm text-muted-foreground mt-1">⭐⭐⭐ 500 followers</p>
            </div>
            <Button className="w-full">My Profile</Button>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Menu */}
      <Card>
        <CardContent className="p-3">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm"
              >
                <item.icon className="h-5 w-5 text-muted-foreground" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </CardContent>
      </Card>
    </div>
  )
}
