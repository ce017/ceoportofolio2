import type { Metadata } from 'next'
import Experiences from '@/components/sections/Experiences'
import SubPageShell from '@/components/SubPageShell'

export const metadata: Metadata = {
  title: 'Military RP | Ceo',
  description: 'The Roblox military roleplay groups I have served in, and the ranks I held in each.',
}

export default function ExperiencesPage() {
  return (
    <SubPageShell
      kicker="Military roleplay"
      title="Military RP"
      intro="The Roblox military groups I have served in over the years, and the roles I held in each, from instructor seats up to running a group."
    >
      <Experiences />
    </SubPageShell>
  )
}
