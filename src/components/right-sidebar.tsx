import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, X, Gift, MoreHorizontal } from "lucide-react"

const friendRequests = [
  { id: 1, name: "Fannie Bridges", image: "/diverse-person-avatars.png" },
  { id: 2, name: "Ethan Alvarado", image: "/diverse-person-avatars.png" },
  { id: 3, name: "Caroline Alexander", image: "/diverse-person-avatars.png" },
]

export default function RightSidebar() {
  return (
    <div className="space-y-4 sticky top-6">
      {/* Friend Requests */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Friend Requests</CardTitle>
            <Button variant="link" className="text-xs text-blue-500 p-0 h-auto">
              See all
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {friendRequests.map((request) => (
            <div key={request.id} className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={request.image || "/placeholder.svg"} alt={request.name} />
                <AvatarFallback>{request.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{request.name}</p>
              </div>
              <div className="flex gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 rounded-full bg-blue-500 hover:bg-blue-600 text-white"
                >
                  <Check className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-muted hover:bg-muted/80">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Birthdays */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Birthdays</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/diverse-person-avatars.png" alt="Fannie Bridges" />
              <AvatarFallback>FB</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">Fannie Bridges</p>
            </div>
            <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
              Celebrate
            </Button>
          </div>

          <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
            <Gift className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Upcoming Birthdays</p>
              <p className="text-xs text-muted-foreground mt-1">See other 16 have upcoming birthdays</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sponsored Ads */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Sponsored Ads</CardTitle>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <img src="/red-flower-watercolor.jpg" alt="BigChef Lounge" className="w-full rounded-lg" />
            <div className="flex items-start gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/restaurant-logo.png" alt="BigChef Lounge" />
                <AvatarFallback>BC</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-blue-500">BigChef Lounge</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nea nobis repellendus, aut quos, voluptatum
                  dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
