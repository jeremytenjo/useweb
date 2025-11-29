import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming/create'

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Useweb',
    brandImage: undefined,
    brandTarget: '_blank',

    // styles
    colorSecondary: '#fff',
    appContentBg: '#000',
    barBg: '#000',
  }),
})
