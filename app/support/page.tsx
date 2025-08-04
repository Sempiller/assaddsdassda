"use client"

import type React from "react"
import IntersectionObserverWrapper from "@/components/ui/intersection-observer-wrapper" // Added import

import { Button } from "@/components/ui/button"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Ticket, BookOpen, MessageSquare } from "lucide-react"
// import { submitTicket } from "@/actions/ticket" // Removed import

interface SupportCardProps {
  icon: React.ElementType
  title: string
  description: string
  buttonText?: string
  comingSoon?: boolean
  dialogContent?: React.ReactNode
}

const supportOptions: SupportCardProps[] = [
  {
    icon: Ticket,
    title: "Feedback", // Changed from "Submit a Ticket"
    description: "Share your thoughts and suggestions to help us improve SempCloud.", // Updated description
    buttonText: "Give Feedback", // Changed button text
    comingSoon: true, // Set to true
    // dialogContent: <TicketForm />, // Removed dialog content
  },
  {
    icon: BookOpen,
    title: "Knowledge Base",
    description: "Explore our comprehensive knowledge base for quick solutions to common issues.",
    comingSoon: true,
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with one of our support agents for immediate assistance.",
    comingSoon: true,
  },
]

// Removed TicketForm component as it's no longer needed
/*
function TicketForm() {
  const [state, formAction, isPending] = useActionState(submitTicket, null)
  const [dialogOpen, setDialogOpen] = useState(true) // Control dialog state

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="ticketSubject" className="text-white">
          Subject:
        </Label>
        <Input
          id="ticketSubject"
          name="subject"
          required
          placeholder="Enter ticket subject"
          className="mt-1 bg-gray-800 border-gray-700 text-white focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <Label htmlFor="ticketDescription" className="text-white">
          Description:
        </Label>
        <Textarea
          id="ticketDescription"
          name="description"
          required
          placeholder="Enter your issue description"
          className="mt-1 bg-gray-800 border-gray-700 text-white focus:ring-blue-500 focus:border-blue-500 min-h-[100px]"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="primary-blue-gradient text-white px-6 py-2 rounded-lg hover:opacity-90 transition w-full"
      >
        {isPending ? "Submitting..." : "Submit Ticket"}
      </Button>
      {state && (
        <div className={`mt-4 text-center ${state.success ? "text-green-400" : "text-red-400"}`}>{state.message}</div>
      )}
      {state?.success && (
        <DialogClose asChild>
          <Button type="button" variant="secondary" className="mt-2 w-full bg-gray-700 text-white hover:bg-gray-600">
            Close
          </Button>
        </DialogClose>
      )}
    </form>
  )
}
*/

export default function SupportPage() {
  return (
    <section className="container mx-auto px-4 py-20 pt-24 sm:pt-32">
      {" "}
      {/* Removed glass-morphism */}
      <h2 className="text-5xl sm:text-6xl font-black mb-12 text-center tracking-tight">
        Support
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500"> Center</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {supportOptions.map((option, index) => (
          <IntersectionObserverWrapper
            key={index}
            className="feature-card p-6 rounded-lg text-center flex flex-col justify-between"
          >
            <CardHeader>
              <div className="icon-container w-20 h-20 mx-auto mb-6 primary-blue-gradient rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-500">
                <option.icon className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold mb-4 text-white">{option.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-300 mb-4">{option.description}</p>
            </CardContent>
            {option.comingSoon ? (
              <span className="text-gray-500 text-lg font-semibold">Coming Soon</span>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="primary-blue-gradient text-white px-6 py-2 rounded-lg hover:opacity-90 transition w-full">
                    {option.buttonText}
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 text-white border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                      {option.title}
                    </DialogTitle>
                    <DialogDescription className="text-gray-300">
                      Please fill out the form below to submit your ticket.
                    </DialogDescription>
                  </DialogHeader>
                  {option.dialogContent}
                </DialogContent>
              </Dialog>
            )}
          </IntersectionObserverWrapper>
        ))}
      </div>
    </section>
  )
}
