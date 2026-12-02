import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { HomePage } from './home-page.tsx'
import { PlaceholderPage } from './placeholder-page.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (await assets.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
    },
    home(context) {
      return context.render(<HomePage />)
    },
    map(context) {
      return context.render(<PlaceholderPage screen="map" heading="Map" />)
    },
    inventory(context) {
      return context.render(<PlaceholderPage screen="inventory" heading="Inventory" />)
    },
    journal(context) {
      return context.render(<PlaceholderPage screen="journal" heading="Journal" />)
    },
    settings(context) {
      return context.render(<PlaceholderPage screen="settings" heading="Settings" />)
    },
  },
})
