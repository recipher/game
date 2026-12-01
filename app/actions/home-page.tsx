import { Button } from '../ui/button.tsx'
import { Layout } from './layout.tsx'

export function HomePage() {
  return () => (
    <Layout
      aside={
        <section class="rounded-lg border bg-card p-4 text-card-foreground">
          <h2 class="mb-2 text-sm font-medium">Inventory</h2>
          <ul class="space-y-1 text-sm text-muted-foreground">
            <li>A brass lantern</li>
            <li>A folded map</li>
          </ul>
        </section>
      }
    >
      <section class="space-y-4">
        <h1 class="text-2xl font-semibold tracking-tight">The Old Lighthouse</h1>
        <p class="text-muted-foreground">
          You stand at the foot of a crumbling lighthouse. Waves break on the rocks below, and a
          narrow stair winds up into the dark.
        </p>
        <Button>Begin</Button>
      </section>
    </Layout>
  )
}
