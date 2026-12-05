
"use client"
import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  // false on the server, true in the browser: avoids a hydration mismatch,
  // since the server can't know the saved theme
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)

  return (
    <div className="flex flex-col gap-2 items-start bg-sidebar-accent">
      <span className="text-base font-medium">Select mode</span>
      <div role="group" aria-label="Color theme" className="inline-flex rounded-md border border-border p-0.5">
        {OPTIONS.map(({ value, label, icon: Icon }) => {
          const active = mounted && theme === value
          return (
            <button
              key={value}
              type="button"
              onClick={() => setTheme(value)}
              aria-pressed={active}
              title={label}
              aria-label={label}
              className={`rounded p-1.5 transition-colors ${
                active ? "bg-muted text-brand-secondary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={16} />
            </button>
          )
        })}
      </div>
    </div>
  )
}