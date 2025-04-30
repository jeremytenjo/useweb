# Javascript and Typescript - Functions that do not return React components

- Always use objects as a functions arguments named props
- Format the Props type as `${functionName}Props`, make sure the name is pascal case
- Always export the props type
- Do not spread the props object in the function
- Always return an object with a key named based on the returned data
- use the {}[] format for array types
- always put only one variable in an if statement
- Use the function arguments/properties directly instead of assigning them to new local variables
- throw new Error should always include a cause object that includes a publicErrorMessage property and other relevant information
- When creating function files, always add them in a folder named after the function name
- Handle return values in variable declarations, not in the return statement
- Example:

  ```typescript
  // ✅ Good
  const data = response.data || []
  const totalSize = count || 0
  return { data, totalSize }

  // ❌ Bad
  return {
    data: data || [],
    totalSize: count || 0,
  }
  ```

- Use the following structure when creating a function

```
import assert from '@useweb/assert'

export type ${propsName} = {name: string}

    export default async function ${camelCase}(props: ${propsName}) {
      assert<${propsName},>({ props, requiredProps: ['name'] })

      const name = props.name

      return { name }
    }

    export type ${returnName} = ReturnType<typeof ${camelCase}>
```

- use crossfetch instead of fetch, eg 'import crossfetch from 'cross-fetch'

# React components

- prefer css grid over flexbox
- use src/lib/components/dataDisplay/charts/types/LineChart/LineChart.tsx for line charts

# Supabase

- .eq in a Supabase query must always include a satisfies type check for the data
