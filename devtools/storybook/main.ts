import { defineMain } from '@storybook/nextjs-vite/node'
import { codeInspectorPlugin } from 'code-inspector-plugin'

export default defineMain({
  stories: ['../../**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  staticDirs: ['./public'],
  framework: {
    name: '@storybook/nextjs-vite',
    options: {},
  },
  viteFinal: (config) => {
    return {
      ...config,
      plugins: [
        codeInspectorPlugin({
          bundler: 'vite',
          exclude: /\.css$/,
          hotKeys: ['altKey'],
          hideConsole: true,
        }),
        ...(config.plugins || []),
      ],
    }
  },
})
