import { Button } from '../ui/button.tsx'
import { Layout } from './layout.tsx'

export function HomePage() {
  return () => (
    <Layout
      screen="home"
      aside={
        <section>
          <h2 class="mb-1 text-muted-foreground">inventory</h2>
          <ul>
            <li>· A brass lantern</li>
            <li>· A folded map</li>
          </ul>
        </section>
      }
      prompt={
        <label class="flex items-center gap-2">
          <span class="text-muted-foreground">&gt;</span>
          <input
            class="flex-1 bg-transparent outline-none"
            aria-label="Command"
            placeholder="type a command, e.g. climb stair"
          />
        </label>
      }
    >
      <section class="space-y-4">
        <h1 class="text-2xl font-semibold tracking-tight">The Old Lighthouse</h1>
        <p class="text-muted-foreground">
          You stand at the foot of a crumbling lighthouse. Waves break on the rocks below, and a
          narrow stair winds up into the dark.
        </p>
        <Button variant='outline'>Begin</Button>
      </section>
    </Layout>
  )
}
