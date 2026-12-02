import type { Handle } from 'remix/component'

import { Layout, type Screen } from './layout.tsx'

export interface PlaceholderPageProps {
  screen: Exclude<Screen, 'home'>
  heading: string
}

/** Stand-in for screens that have no content yet. */
export function PlaceholderPage(handle: Handle<PlaceholderPageProps>) {
  return () => {
    let { screen, heading } = handle.props

    return (
      <Layout screen={screen} title={heading}>
        <section class="space-y-2">
          <h1 class="text-2xl font-semibold tracking-tight">{heading}</h1>
          <p class="text-muted-foreground">Nothing here yet.</p>
        </section>
      </Layout>
    )
  }
}
