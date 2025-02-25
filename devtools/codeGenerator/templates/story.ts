const getStoryTemplate = ({ name, type = 'component', helpers, folderPath }) => {
  const isFunction = type === 'function'
  const propsName = `${helpers.changeCase.capitalCase(name).split(' ').join('')}Props`
  let storyPrefix = folderPath.split('src')
  storyPrefix = storyPrefix.pop()
  storyPrefix = storyPrefix.substring(1)

  return `//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
${isFunction ? `import AsyncTester from '@useweb/async-tester'` : ''}

import ${name}, { type ${propsName} } from '../src/index'

const defaultArgs: ${propsName} = {
  name: '${name}',
}

export default {
  title: '${storyPrefix}/${name}',
  args: defaultArgs,
  ${isFunction ? `component: ${name}` : ''}
}

const Template = (args: ${propsName}) => {
  ${isFunction ? `const fn = async () => ${name}(args)` : ''}

  return (
    <>
      ${isFunction ? `<AsyncTester fn={fn} autoExec />` : `<${name} {...args} />`}
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: ${propsName} = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
`
}

const componentStory = ({ type }) => {
  return {
    path: ({ name }) => {
      return `stories/${name}.stories.tsx`
    },
    template: ({ name, helpers, folderPath }) => {
      return getStoryTemplate({ name, type, helpers, folderPath })
    },
  }
}

const componentStoryFiles = [componentStory({ type: 'component' })]
const functionStoryFiles = [componentStory({ type: 'function' })]

export { componentStoryFiles, functionStoryFiles }
