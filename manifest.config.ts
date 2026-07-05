import { defineManifest } from '@crxjs/vite-plugin'

const isDev = process.env.NODE_ENV !== 'production'

export default defineManifest({
  manifest_version: 3,
  name: 'Advanced Dashboard for note',
  version: '1.0.0',
  description: '',

  ...(isDev && {
    content_security_policy: {
      extension_pages: "script-src 'self' http://localhost:4000; object-src 'self'",
    },
  }),

  permissions: [
    'storage',
    'cookies'
  ],

  host_permissions: [
    'https://note.com/*',
    'https://ad4n.dev/*',
    'https://clerk.ad4n.dev/*',
    ...(isDev ? ['https://emerging-lemur-20.clerk.accounts.dev/*'] : []),
  ],

  action: {
    default_popup: 'index.html',
    default_icon: {
      '16': 'icon16.png',
      '48': 'icon48.png',
      '128': 'icon128.png'
    }
  },

  icons: {
    '16': 'icon16.png',
    '48': 'icon48.png',
    '128': 'icon128.png'
  }
})