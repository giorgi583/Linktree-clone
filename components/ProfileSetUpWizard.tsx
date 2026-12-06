// components/profile-setup-wizard.tsx
"use client"
import { useState, useActionState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { setProfile } from "@/app/actions/auth"
import {updateTheme} from "@/app/actions/prefferences"
import { ThemeStep } from "./themeSelector"
import { DetailsStep } from "./avatarBioForm"
import { usePathname } from "next/navigation"
import toast from "react-hot-toast"
export function ProfileSetupWizard({user}: { user?: any }) {
  const [step, setStep] = useState<"theme" | "details">("theme")
  const [theme, setTheme] = useState(user?.theme || "default")
  const [state, formAction, isPending] = useActionState(setProfile, null)
  const [updateState, updateAction, isUpdating] = useActionState(updateTheme, null)
 const pathname = usePathname()
 useEffect(() => {
  if (updateState?.success) {
    toast.success('Theme updated successfully')
  }
  if (updateState?.error) {
    toast.error('Failed to update theme:' + updateState.error)
  }
}, [updateState])
 if(pathname === '/dashboard/settings') {
 return (
  <form className="min-w-100" action={updateAction}>
     <input type="hidden" name="theme" value={theme} />
  <motion.div
            key="theme"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ThemeStep
              selected={theme}
              onSelect={setTheme}
              onNext={() => setStep("details")}
              onSkip={() => setStep("details")} // skip just keeps the default/current value
            />
          </motion.div>
          <button className="bg-brand text-white hover:bg-brand/90 p-2 rounded-md" type="submit" disabled={isUpdating}>
            {isUpdating ? "Saving..." : "Save"}
          </button>
        </form>
 )
 }
  return (
    <form className="min-w-100" action={formAction}>
      {/* theme travels with the form as a hidden field, updated by step 1 */}
      <input type="hidden" name="theme" value={theme} />

      <AnimatePresence mode="wait">
        {step === "theme" ? (
          <motion.div
            key="theme"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ThemeStep
              selected={theme}
              onSelect={setTheme}
              onNext={() => setStep("details")}
              onSkip={() => setStep("details")} // skip just keeps the default/current value
            />
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <DetailsStep onBack={() => setStep("theme")} isPending={isPending} />
          </motion.div>
        )}
      </AnimatePresence>

      {state?.error && <p className="text-sm text-red-500 mt-4">{state.error}</p>}
    </form>
  )
}