import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { HomeLayoutsPrototype } from './home-layouts.prototype.tsx'
import { HomePage } from './home-page.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (await assets.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
    },
    home(context) {
      // PROTOTYPE: layout variants behind ?variant=, see home-layouts.prototype.tsx
      let variant = context.url.searchParams.get('variant')
      if (variant) {
        let screen = context.url.searchParams.get('screen')
        return context.render(<HomeLayoutsPrototype variant={variant} screen={screen} />)
      }
      return context.render(<HomePage />)
    },
  },
})
