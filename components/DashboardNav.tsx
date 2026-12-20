"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname, useSearchParams } from "next/navigation"
import { Link2, BarChart3, UserRound, Settings, LayoutDashboard, LogOut, CheckCircle, ChartNoAxesColumnIncreasing, ChartLine, ChartPie, CircleGauge, ArrowRight } from "lucide-react"
import { signOut } from "next-auth/react"
import ProgressCircle from "./ProgressCircle"
import userPic from '../public/user-icon.webp'
import React, { useRef } from "react"

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/links", label: "Links", icon: Link2 },
  { href: "/dashboard/analytics?days=30", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function DashboardNav({
  username,
  name,
  avatarUrl,
  bio,
}: {
  username: string
  name: string | null
  avatarUrl: string | null
  bio: string | null
}) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [position, setPosition] = React.useState({left: 0, width: 0})
  
const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const updatePosition = () => {
      const nav = navRef.current
      const indicator = indicatorRef.current
      if(!nav || !indicator) return;
      const activeLink = nav.querySelector(`[data-active="true"]`) as HTMLElement | null;
      if (!activeLink) return;
      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      setPosition({left: linkRect.left - navRect.left, width: linkRect.width})
    }
    updatePosition()
    const resizeObserver = new ResizeObserver(updatePosition)
    if(navRef.current) resizeObserver.observe(navRef.current)
    window.addEventListener('resize', updatePosition)
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updatePosition)}
  }, [pathname, searchParams])
  return (
    <>
    <aside className="flex w-16 flex-col justify-between border-r border-border py-6 md:w-56 max-sm:hidden">
      <div>
        <Link href="/dashboard" className="flex items-center gap-2 px-4 pb-8">
          <svg viewBox="0 0 25 35" width="28" height="28" aria-hidden="true">
            <defs>
              <linearGradient id="navRibbon" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--color-brand)" />
                <stop offset="100%" stopColor="var(--color-brand-secondary)" />
              </linearGradient>
            </defs>
            <path
              d="M8,24 C4,16 12,8 16,8 C20,8 28,16 24,24 C20,32 12,24 16,20 C18,18 22,14 20,10"
              fill="none"
              stroke="url(#navRibbon)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="hidden text-lg font-semibold text-brand-secondary md:inline">
            Link<span className="text-brand">tree</span>
          </span>
        </Link>

        <nav className="flex flex-col gap-1 px-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === (searchParams.get("days") ? href.split('?')[0] : href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-[#115e59]/20 text-brand-secondary font-medium"
                    : "text-sidebar-accent-foreground hover:bg-border"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="hidden md:inline">{label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="px-2">
        {(!bio || !avatarUrl) && <div className="mb-3 flex flex-col gap-2  rounded-xl border border-border bg-muted px-3 py-2 max-md:px-0 max-md:py-0 text-sm text-foreground-secondary">
          <p className="text-sm text-stone-500 max-md:hidden">Complete your profile to get started.</p>
          <Link title="Complete profile" href="/onboarding" className="text-brand-secondary rounded-xl flex flex-col items-center gap-2 p-2 bg-brand-tertiary"><ProgressCircle progress={75} /> 
          <p className="text-sm font-medium flex items-center gap-2 max-md:hidden">Complete Profile <ArrowRight className="w-4 h-4" /></p>
          </Link>
          </div>}
        <a
          href={`/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 hidden rounded-md border border-border px-3 py-2 text-xs text-stone-500 hover:border-[#115e59]/40 hover:text-[#115e59] md:block"
        >
          View your page ↗
        </a>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-stone-500 hover:bg-chart-1/20"
        >
          {avatarUrl ? (
            <Image src={avatarUrl} alt={name ?? username} width={24} height={24} className="rounded-full w-6 h-6" />
          ) : (
            <div><Image src={userPic} alt={name ?? username} className="h-6 w-6 rounded-full" /></div>
          )}
          <span className="hidden truncate md:flex md:items-center md:gap-2 text-destructive">Log out <LogOut className="w-4 h-4" /></span>
        </button>
      </div>
    </aside>
    <aside className="fixed bottom-2 left-2 right-2 flex gap-2 rounded-full border border-border backdrop-blur-lg px-6 py-3 text-brand-tertiary sm:hidden max-[400px]:px-3 max-[400px]:py-2 z-150">
     <nav ref={navRef} className="flex items-center justify-between w-full gap-1 relative">
      <div ref={indicatorRef} className="w-5 h-9 rounded-md bg-brand-secondary/10 absolute top-0 left-1 pointer-events-none transition-all duration-300"
      style={{transform: `translateX(${position.left}px)`, width: position.width}}/>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => { 
            const isActive = pathname === (searchParams.get("days") ? href.split('?')[0] : href)
            return (
              <Link
                key={href}
                href={href}
                data-active={isActive}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-base transition-colors ${
                  isActive
                    ? "text-brand-secondary font-medium"
                    : "text-foreground hover:bg-stone-100"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}