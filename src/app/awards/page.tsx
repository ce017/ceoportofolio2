import type { Metadata } from 'next'
import Awards from '@/components/sections/Awards'
import SubPageShell from '@/components/SubPageShell'

export const metadata: Metadata = {
  title: 'My Awards | Ceo',
  description: 'Badges, ribbons and decorations earned across the Roblox military groups I serve in.',
}

export default function AwardsPage() {
  return (
    <SubPageShell
      kicker="Military roleplay"
      title="My Awards"
      intro="Every badge, ribbon and decoration I have been awarded in the Roblox military groups I serve in. The USAF list comes straight from the group's own decorations database."
    >
      <Awards />
    </SubPageShell>
  )
}
