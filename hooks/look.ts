import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const LANTERN = '#f5c86a'
const LEAF = '#9ccf9a'

export const { theme, problems } = makeColors({
  label: 'Treehouse night',
  only: 'dark',
  roles: { accent: LANTERN, danger: '#e08a7d', success: LEAF, warning: '#e8a657', pro: '#b3a5e0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d162b',
        'surface-1': '#131e37',
        'surface-2': '#182541',
        'surface-3': '#1d2b49',
        'text-primary': '#f3ead6',
        'text-secondary': '#cdc9c0',
        'text-muted': '#a3a9b8',
      },
    },
  },
})

export const COLORS: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

export const LOOK: ThemeSetArgs = {
  ...COLORS,
  style: {
    Heading: { color: LANTERN },
    // Moss, with a leaf-green edge.
    UserMessage: { color: '#eaf3e2', backgroundColor: '#22392f', borderColor: '#4d7558', borderWidth: 1, radius: 16 },
  },
}
