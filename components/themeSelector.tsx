// components/theme-step.tsx
"use client"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRESET_THEMES } from "@/lib/themes"
import { usePathname } from "next/navigation"

export function ThemeStep({
  selected,
  onSelect,
  onNext,
  onSkip,
}: {
  selected: string
  onSelect: (id: string) => void
  onNext: () => void 
  onSkip: () => void
}) {
  const pathname = usePathname()
  
  return (
    <div className={`space-y-6 ${pathname === "/dashboard/links" ? "pr-10" : ""}`}>
      <div>
        <h2 className="text-xl font-semibold">Pick a theme</h2>
        <p className="text-sm text-muted-foreground">You can change this later.</p>
      </div>

      <div className={`grid ${pathname === "/dashboard/links" ? "grid-cols-4 gap-1" : "grid-cols-3  gap-4 max-md:grid-cols-2 max-[500px]:!grid-cols-1" }`}>
        {Object.entries(PRESET_THEMES).map(([key, value]) => {
          const isActive = selected === key
          return (
            <motion.button
              type="button"
              key={key}
              onClick={() => onSelect(key)}
              whileTap={{ scale: 0.96 }}
              animate={{ scale: isActive ? 1.02 : 1 }}
              className={`relative rounded-xl ${pathname === '/dashboard/links' ? 'max-w-25 p-1' : 'max-w-80 p-4 max-lg:max-w-60 max-sm:p-2 min-w-0'} border-2  text-left ${
                isActive ? "border-brand" : "border-border"
              }`}
            >
              <div
                className="max-h-16 rounded-lg mb-3 flex flex-col justify-between items-start p-2"
                style={{ background: value.background }}
              >
                <div className='font-semibold text-lg' style={{ color: value.textColor }}>A</div>
                <div
                  className="rounded px-2 py-1 text-xs border-2"
                  style={{ background: value.buttonColor, color: value.buttonText, borderColor: value.buttonText }}
                >
                  Link
                </div>
              </div>
              <span className="font-medium text-sm">{value.label}</span>
              {isActive && (
                <motion.div
                  layoutId="theme-check"
                  className="absolute top-2 right-2 bg-brand rounded-full p-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <Check size={14} className="text-white" />
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="flex justify-between">
       {pathname === '/onboarding' && <Button type="button" variant="ghost" onClick={onSkip}>
          Skip
        </Button>}
       {pathname !== '/dashboard/settings' && <Button className={`${pathname === '/dashboard/links' && 'absolute top-0 right-15 max-sm:right-10'}`} type="button" onClick={onNext}>
         {pathname !== '/onboarding' ? 'Save' : 'Next' }
        </Button>}
      </div>
    </div>
  )
}