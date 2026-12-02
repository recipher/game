import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { router } from '../router.ts'
import { routes } from '../routes.ts'

describe('root controller', () => {
  it('GET / returns the home page', async () => {
    let response = await router.fetch(new URL(routes.home.href(), 'http://localhost'))

    assert.equal(response.status, 200)
    assert.match(response.headers.get('Content-Type') ?? '', /text\/html/)
    assert.match(await response.text(), /<html[\s>]/)
  })

  for (let name of ['map', 'inventory', 'journal', 'settings'] as const) {
    it(`GET ${routes[name].href()} returns its screen with the nav item marked current`, async () => {
      let response = await router.fetch(new URL(routes[name].href(), 'http://localhost'))
      let html = await response.text()

      assert.equal(response.status, 200)
      assert.match(html, new RegExp(`href="${routes[name].href()}"[^>]*aria-current="page"`))
    })
  }
})
