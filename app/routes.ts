import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  map: '/map',
  inventory: '/inventory',
  journal: '/journal',
  settings: '/settings',
})
