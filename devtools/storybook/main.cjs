const stories = require('./storiesList.cjs')

module.exports = {
  stories,
  framework: '@storybook/nextjs',
  // https://storybook.js.org/docs/react/configure/images-and-assets#serving-static-files-via-storybook
  staticDirs: ['./public'],
  core: { builder: 'webpack5', disableTelemetry: true },
  addons: [
    {
      name: '@storybook/addon-essentials',
      options: {
        actions: false,
      },
    },
    '@storybook/addon-links',
    '@storybook/addon-interactions',
  ],
}
