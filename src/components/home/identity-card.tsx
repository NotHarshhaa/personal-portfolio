import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Clock } from '@/components/ui/clock'
import { Corners } from '@/components/frame'
import { BorderBeam } from '@/components/ui/border-beam'
import { BadgeCheck, MapPin } from 'lucide-react'
import type { AvatarProps } from '@/types'

type IdentityCardProps = {
  avatar: AvatarProps
  role: string
}

/**
 * Passport-style identity card for the hero. Pairs a framed avatar with a
 * compact live readout (role, base, local time, availability).
 */
export function IdentityCard({ avatar, role }: IdentityCardProps) {
  return (
    <div className="group relative w-full border border-border bg-background">
      <BorderBeam />
      <div className="flex items-center justify-between border-b border-border px-3 py-2 font-mono text-3xs tracking-[0.16em] text-muted-foreground uppercase">
        <span>identity.card</span>
        <span className="inline-flex items-center gap-1.5 text-success">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          verified
        </span>
      </div>

      <div className="flex max-lg:items-stretch lg:flex-col">
        <div className="bg-dot-grid relative flex shrink-0 items-center justify-center overflow-hidden border-border p-4 max-lg:border-r sm:px-6 lg:py-7">
          <div className="relative">
            <div className="relative overflow-hidden">
              <Corners size="lg" offset="none" />
              <Avatar className="size-24 overflow-hidden rounded-none border border-border bg-muted sm:size-32 lg:size-44">
                <AvatarImage
                  src="/assets/avatar.png"
                  alt={avatar.name}
                  className="rounded-none object-cover"
                />
                <AvatarFallback className="rounded-none bg-muted font-heading text-3xl font-semibold tracking-wider">
                  {avatar.initials}
                </AvatarFallback>
              </Avatar>
              <span
                aria-hidden
                className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-transparent via-signal/25 to-transparent"
              />
            </div>
            <span className="absolute -right-2 -bottom-2 border border-border bg-background px-1.5 py-0.5 font-mono text-4xs font-semibold tracking-[0.14em] text-foreground uppercase shadow-hard sm:px-2 sm:py-1 sm:text-3xs">
              5+ yrs
            </span>
          </div>
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-1 content-center border-border lg:grid-cols-2 lg:border-t">
          <div className="border-b border-border px-3.5 py-3 lg:col-span-2">
            <p className="font-heading text-base leading-tight font-semibold tracking-tight sm:text-lg">
              Harshhaa Vardhan Reddy
            </p>
            <p className="mt-0.5 font-mono text-3xs tracking-[0.14em] text-muted-foreground uppercase">
              {role}
            </p>
          </div>

          <div className="flex items-center gap-1.5 border-border px-3.5 py-2.5 text-2xs text-muted-foreground max-lg:border-b lg:border-r">
            <MapPin className="size-3 text-muted-foreground/70" />
            Hyderabad, IN
          </div>
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-2xs text-muted-foreground tabular-nums">
            <span className="text-4xs tracking-[0.14em] uppercase opacity-60">
              local
            </span>
            <Clock className="text-foreground" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/20 px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-3xs tracking-[0.14em] text-success uppercase">
          <BadgeCheck className="size-3" />
          open to build
        </span>
        <span
          aria-hidden
          className="h-4 w-24 opacity-60"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, var(--foreground) 0, var(--foreground) 1px, transparent 1px, transparent 3px, var(--foreground) 3px, var(--foreground) 5px, transparent 5px, transparent 7px)',
          }}
        />
        <span className="font-mono text-4xs tracking-[0.12em] text-muted-foreground/60">
          PFE-2026
        </span>
      </div>
    </div>
  )
}
