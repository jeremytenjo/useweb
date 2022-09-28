// https://github.com/jeremytenjo/super-code-generator/tree/master#component-type-properties
const files = [
  {
    path: () => `src/index.ts`,
    template: ({ name, helpers }) => {
      const upperName = helpers.changeCase.capitalCase(name)
      const upperNameNoSpace = upperName.split(' ').join('')
      const propsName = `${upperNameNoSpace}Props`
      const returnName = `${upperNameNoSpace}Return`
      const useReturnName = `Use${returnName}`

      return `import { Object as TSObject } from 'ts-toolbelt'
    import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
      
    export type ${propsName} = {name: string}

    export type ${returnName} = {data: string}
    
    export default function ${name}(props: ${propsName}): ${returnName} {
      const data = 'hi'
      
      return {data}
    }


type ${useReturnName}1 = TSObject.P.Update<UseAsyncReturn, ['result'],${returnName}>

export type ${useReturnName} = TSObject.P.Update<
  ${useReturnName}1,
  ['exec'],
  (props: ${propsName}) => any
>  
 

export const use${upperNameNoSpace} = (props: ${propsName}): ${useReturnName} => {
  const data = useAsync({
    fn: ${name},
    additionalPayload: props,
    autoExec: true,
  })

  return data
}
    
    
    `
    },
  },
]

const template = {
  type: 'Function with Hook',
  files,
}

module.exports = {
  files,
  template,
}
