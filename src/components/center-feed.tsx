"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ImageIcon, Video, BarChart3, Calendar, MoreHorizontal, Smile, Send, Share2, MessageCircle, ThumbsUp } from "lucide-react"
import Image from "next/image"
import { CommentsModal } from "./comments-modal"
import { useState, useRef, useEffect } from "react"
import EmojiPicker, { EmojiClickData } from "emoji-picker-react"
import { Textarea } from "./ui/textarea"

const stories = [
    { id: 1, name: "Add a Story", image: "https://images.pexels.com/photos/8285057/pexels-photo-8285057.jpeg", isAdd: true },
    { id: 2, name: "Martin", image: "https://images.pexels.com/photos/33870387/pexels-photo-33870387.jpeg" },
    { id: 3, name: "Florence", image: "https://images.pexels.com/photos/3727715/pexels-photo-3727715.jpeg" },
    { id: 4, name: "Claudia", image: "https://images.pexels.com/photos/9407837/pexels-photo-9407837.jpeg" },
    { id: 5, name: "Garrett", image: "https://images.pexels.com/photos/31950361/pexels-photo-31950361.jpeg" },
    { id: 6, name: "Florence", image: "https://images.pexels.com/photos/3727715/pexels-photo-3727715.jpeg" },
    { id: 7, name: "Claudia", image: "https://images.pexels.com/photos/9407837/pexels-photo-9407837.jpeg" },
    { id: 8, name: "Garrett", image: "https://images.pexels.com/photos/31950361/pexels-photo-31950361.jpeg" },
    { id: 9, name: "Florence", image: "https://images.pexels.com/photos/3727715/pexels-photo-3727715.jpeg" },
    { id: 10, name: "Claudia", image: "https://images.pexels.com/photos/9407837/pexels-photo-9407837.jpeg" },
    { id: 11, name: "Garrett", image: "https://images.pexels.com/photos/31950361/pexels-photo-31950361.jpeg" },
]

const sampleComments = [
    {
        id: 1,
        author: "John Smith",
        avatar: "https://images.pexels.com/photos/33870387/pexels-photo-33870387.jpeg",
        content: "This is absolutely stunning! Where was this taken?",
        timestamp: "1 hour ago",
    },
    {
        id: 2,
        author: "Sarah Johnson",
        avatar: "https://images.pexels.com/photos/3727715/pexels-photo-3727715.jpeg",
        content: "Amazing colors! The detail on this dragon is incredible.",
        timestamp: "45 minutes ago",
    },
    {
        id: 3,
        author: "Mike Chen",
        avatar: "/diverse-user-avatars.png",
        content: "I love the traditional architecture in the background.",
        timestamp: "30 minutes ago",
    },
    {
        id: 4,
        author: "Emily Davis",
        avatar: "https://images.pexels.com/photos/9407837/pexels-photo-9407837.jpeg",
        content: "This would make a great wallpaper!",
        timestamp: "20 minutes ago",
    },
    {
        id: 5,
        author: "David Wilson",
        avatar: "/diverse-user-avatars.png",
        content: "The craftsmanship is outstanding. Thanks for sharing!",
        timestamp: "10 minutes ago",
    },
]

export default function CenterFeed() {
    const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false)
    const [comment, setComment] = useState("") // State for comment input
    const [postContent, setPostContent] = useState("") // State for post input
    const [showCommentEmojiPicker, setShowCommentEmojiPicker] = useState(false) // State for comment emoji picker visibility
    const [showPostEmojiPicker, setShowPostEmojiPicker] = useState(false) // State for post emoji picker visibility
    const commentEmojiButtonRef = useRef(null) // Ref for comment emoji button
    const postEmojiButtonRef = useRef(null) // Ref for post emoji button
    const commentEmojiPickerRef = useRef(null) // Ref for comment emoji picker
    const postEmojiPickerRef = useRef(null) // Ref for post emoji picker

    // Handle emoji selection for comments
    const handleCommentEmojiClick = (emojiData: EmojiClickData) => {
        setComment((prev) => prev + emojiData.emoji)
    }

    // Handle emoji selection for posts
    const handlePostEmojiClick = (emojiData: EmojiClickData) => {
        setPostContent((prev) => prev + emojiData.emoji)
    }

    // Toggle comment emoji picker
    const toggleCommentEmojiPicker = () => {
        setShowCommentEmojiPicker((prev) => !prev)
        setShowPostEmojiPicker(false) // Close post emoji picker when opening comment one
    }

    // Toggle post emoji picker
    const togglePostEmojiPicker = () => {
        setShowPostEmojiPicker((prev) => !prev)
        setShowCommentEmojiPicker(false) // Close comment emoji picker when opening post one
    }

    // Close emoji pickers when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Close comment emoji picker
            if (
                commentEmojiPickerRef.current &&
                !commentEmojiPickerRef.current.contains(event.target) &&
                commentEmojiButtonRef.current &&
                !commentEmojiButtonRef.current.contains(event.target)
            ) {
                setShowCommentEmojiPicker(false)
            }

            // Close post emoji picker
            if (
                postEmojiPickerRef.current &&
                !postEmojiPickerRef.current.contains(event.target) &&
                postEmojiButtonRef.current &&
                !postEmojiButtonRef.current.contains(event.target)
            ) {
                setShowPostEmojiPicker(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className="space-y-4">
            {/* Stories Section */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex gap-4 overflow-x-auto py-2 max-w-full lg:max-w-[800px] mx-auto no-scrollbar">
                        {stories.map((story) => (
                            <div key={story.id} className="flex flex-col items-center gap-2 min-w-[80px]">
                                <div
                                    className={`relative ${story.isAdd ? "ring-2 ring-primary" : "ring-2 ring-blue-500"} rounded-full p-1`}
                                >
                                    <Avatar className="h-16 w-16">
                                        <AvatarImage src={story.image || "/placeholder.svg"} alt={story.name} />
                                        <AvatarFallback>{story.name[0]}</AvatarFallback>
                                    </Avatar>
                                </div>
                                <span className="text-xs text-center">{story.name}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Post Creation */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex gap-3 mb-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src="https://images.pexels.com/photos/8285057/pexels-photo-8285057.jpeg" alt="You" />
                            <AvatarFallback>You</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 relative">
                            <Textarea 
                                placeholder="What's on your mind?" 
                                className="min-h-[60px] resize-none pr-10"
                                value={postContent}
                                onChange={(e) => setPostContent(e.target.value)}
                            />
                            <div className="absolute bottom-2 right-2">
                                <Button 
                                    size="icon" 
                                    variant="ghost" 
                                    className="h-8 w-8"
                                    ref={postEmojiButtonRef}
                                    onClick={togglePostEmojiPicker}
                                >
                                    <Smile className="h-4 w-4 text-yellow-500" />
                                </Button>
                                {showPostEmojiPicker && (
                                    <div
                                        ref={postEmojiPickerRef}
                                        className="absolute z-50 top-full right-0 mt-2 transition-all duration-300 ease-in-out transform scale-100 opacity-100"
                                    >
                                        <div className="emoji-picker-responsive">
                                            <EmojiPicker 
                                                onEmojiClick={handlePostEmojiClick}
                                                width="100%"
                                                height={400}
                                                previewConfig={{
                                                    showPreview: false
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <ImageIcon className="h-4 w-4 text-green-500" />
                            Photo
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                            <Video className="h-4 w-4 text-pink-500" />
                            Video
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                            <BarChart3 className="h-4 w-4 text-orange-500" />
                            Poll
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                            <Calendar className="h-4 w-4 text-red-500" />
                            Event
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Feed Post */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex gap-3">
                            <Avatar>
                                <AvatarImage src="https://images.pexels.com/photos/8285057/pexels-photo-8285057.jpeg" alt="Christina Leonard" />
                                <AvatarFallback>CL</AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="font-semibold">Christina Leonard</h4>
                                <p className="text-xs text-muted-foreground">2 hours ago</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-5 w-5" />
                        </Button>
                    </div>

                    <img src="https://images.pexels.com/photos/33984908/pexels-photo-33984908.jpeg" alt="Post content" className="w-full object-cover rounded-lg mb-4" />

                    <p className="text-sm mb-4">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nea nobis repellendus, aut quos, voluptatum...
                    </p>

                    {/* Post interactions (likes, comments, shares) */}
                    <div className="flex items-center gap-6 py-3 border-y border-border">
                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                            <ThumbsUp className="h-4 w-4" />
                            <span className="text-sm">Like</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                            <MessageCircle className="h-4 w-4" />
                            <span className="text-sm">Comment</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                            <Share2 className="h-4 w-4" />
                            <span className="text-sm">Share</span>
                        </Button>
                    </div>

                    {/* Comment input section with emoji picker */}
                    <div className="flex gap-3 mt-4 relative">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://images.pexels.com/photos/8285057/pexels-photo-8285057.jpeg" alt="You" />
                            <AvatarFallback>You</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex gap-2 items-center relative">
                            <Input
                                placeholder="Write a comment..."
                                className="flex-1"
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                            <div className="relative">
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    ref={commentEmojiButtonRef}
                                    onClick={toggleCommentEmojiPicker}
                                >
                                    <Smile className="h-4 w-4 text-yellow-500" />
                                </Button>
                                {showCommentEmojiPicker && (
                                    <div
                                        ref={commentEmojiPickerRef}
                                        className="absolute z-50 bottom-10 right-0 transition-all duration-300 ease-in-out transform scale-100 opacity-100"
                                    >
                                        <div className="emoji-picker-responsive">
                                            <EmojiPicker 
                                                onEmojiClick={handleCommentEmojiClick}
                                                width="100%"
                                                height={400}
                                                previewConfig={{
                                                    showPreview: false
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                            <Button size="icon" variant="ghost">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* First 2 comments */}
                    <div className="mt-4 space-y-4">
                        {sampleComments.slice(0, 2).map((comment) => (
                            <div key={comment.id} className="flex gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={comment.avatar || "/placeholder.svg"} alt={comment.author} />
                                    <AvatarFallback>{comment.author[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="bg-muted rounded-lg px-3 py-2">
                                        <p className="font-semibold text-sm">{comment.author}</p>
                                        <p className="text-sm">{comment.content}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1 ml-3">{comment.timestamp}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* "See more" button to open comments modal */}
                    {sampleComments.length > 2 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="w-full mt-4 text-muted-foreground"
                            onClick={() => setIsCommentsModalOpen(true)}
                        >
                            See more comments ({sampleComments.length - 2} more)
                        </Button>
                    )}
                </CardContent>
            </Card>

            {/* Comments modal */}
            <CommentsModal
                isOpen={isCommentsModalOpen}
                onClose={() => setIsCommentsModalOpen(false)}
                comments={sampleComments}
            />

            <style jsx>{`
                .emoji-picker-responsive {
                    max-width: 100vw;
                }
                
                @media (max-width: 640px) {
                    .emoji-picker-responsive {
                        width: 300px;
                    }
                    
                    .emoji-picker-responsive .EmojiPickerReact {
                        --epr-emoji-size: 20px;
                        --epr-header-padding: 10px;
                    }
                }
                
                @media (max-width: 400px) {
                    .emoji-picker-responsive {
                        width: 280px;
                    }
                    
                    .emoji-picker-responsive .EmojiPickerReact {
                        --epr-emoji-size: 18px;
                    }
                }
            `}</style>
        </div>
    )
}