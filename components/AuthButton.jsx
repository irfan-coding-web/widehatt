"use client"
import { useState } from "react"
import { Button } from "./ui/button"
import { LogIn, LogOut } from "lucide-react"
import { AuthModal } from "./AuthModal"
import { signOut } from "@/app/actions"
import { SidebarMenuButton } from "./ui/sidebar" // Import this

const AuthButton = ({ user }) => {
  const [showAuthModal, setShowAuthModal] = useState(false)

 
    return (
      <form action={signOut} className="w-full">
        <SidebarMenuButton
          type="submit"
          tooltip="Sign Out"
          className="text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          {/* Wrapping in span is CRITICAL for the collapse effect */}
          <span>Sign Out</span>
        </SidebarMenuButton>
      </form>
    )
  }
const AuthLoginButton = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  
  return (
    <>
      <Button 
        onClick={() => setShowAuthModal(true)} 
        className="bg-[#6E38EC] hover:bg-[#5a2db8] text-white"
      >
        <LogIn className="h-4 w-4 mr-2" />
        <span>Sign In</span>
      </Button>

      {/* Move the modal OUTSIDE the button */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  )
}

export { AuthButton, AuthLoginButton }