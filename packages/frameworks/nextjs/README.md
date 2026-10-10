# useNextjsUrlQuery Hook Documentation

## Overview

`useNextjsUrlQuery` is a React hook from `@useweb/nextjs/useNextjsUrlQuery` that enables seamless interaction with URL query parameters in Next.js applications. It provides type-safe access to query parameters and methods to update them reactively.

## Import

```typescript
import useNextjsUrlQuery from '@useweb/nextjs/useNextjsUrlQuery';
```

## Basic Usage

### Simple Parameter Extraction

Extract a single query parameter from the URL:

```typescript
const url = useNextjsUrlQuery<{ email: string }>({
  returnSchema: [
    {
      name: 'email',
      type: 'string',
    },
  ],
});

// Access the parameter
const email = url.query?.email;
```

**URL Example:** `https://example.com/page?email=user@example.com`

### Multiple Parameters

Extract multiple query parameters at once:

```typescript
const url = useNextjsUrlQuery<{
  code: string;
  state: string;
}>({
  returnSchema: [
    {
      name: 'code',
      type: 'string',
    },
    {
      name: 'state',
      type: 'string',
    },
  ],
});

const code = url.query?.code;
const state = url.query?.state;
```

**URL Example:** `https://example.com/callback?code=auth123&state=xyz789`

### Different Data Types

The hook supports multiple data types in the `returnSchema`:

```typescript
const url = useNextjsUrlQuery<{
  selectedPetId: number;
  category: string;
}>({
  returnSchema: [
    {
      name: 'selectedPetId',
      type: 'number',
    },
    {
      name: 'category',
      type: 'string',
    },
  ],
});
```

**URL Example:** `https://example.com/page?selectedPetId=42&category=fun-playful`

## Return Value

The hook returns an object with the following properties:

### `query`

- **Type:** `Record<string, any> | undefined`
- **Description:** An object containing the parsed query parameters. May be `undefined` if parameters are not yet loaded.

### `update(options)`

- **Type:** Function
- **Description:** Updates a specific query parameter in the URL without reloading the page
- **Parameters:**
  - `name`: The parameter name to update
  - `value`: The new value for the parameter

```typescript
url.update({ name: 'variantId', value: 'new-value' });
```

## Common Patterns

### Pattern 1: Conditional Rendering Based on Query Parameter

```typescript
const url = useNextjsUrlQuery<{
  section: 'portraits' | 'styles'
}>({
  returnSchema: [
    {
      name: 'section',
      type: 'string',
    },
  ],
})

const selectedPage = url.query?.section || 'portraits'

return (
  <>
    {selectedPage === 'portraits' && <PortraitsList />}
    {selectedPage === 'styles' && <StylesList />}
  </>
)
```

**URL Example:** `https://example.com/dashboard?section=styles`

### Pattern 2: Filter Data Based on Query Parameter

```typescript
const url = useNextjsUrlQuery<{
  category: string
}>({
  returnSchema: [
    {
      name: 'category',
      type: 'string',
    },
  ],
})

const category = url.query?.category

const filterDataFn = category
  ? ({ data }) => ({
      data: data.filter((item) => item.category === category),
    })
  : undefined

return <DataList filterDataFn={filterDataFn} />
```

**URL Example:** `https://example.com/styles?category=art-movements`

### Pattern 3: Dynamically Update Query Parameters

```typescript
const url = useNextjsUrlQuery<{
  variantId: string
}>({
  returnSchema: [
    {
      name: 'variantId',
      type: 'string',
    },
  ],
})

const handleVariantChange = (newVariantId) => {
  url.update({ name: 'variantId', value: newVariantId })
}

return <Button onClick={() => handleVariantChange('variant-123')}>Select</Button>
```

### Pattern 4: Use Query Parameter with Async Data Fetching

```typescript
const url = useNextjsUrlQuery<{
  code: string;
  state: string;
}>({
  returnSchema: [
    {
      name: 'code',
      type: 'string',
    },
    {
      name: 'state',
      type: 'string',
    },
  ],
});

const res = useData({
  id: 'fetchToken',
  get: {
    fetcher: async () => {
      const result = await exchangeCodeForToken({
        code: url.query?.code as string,
        state: url.query?.state as string,
      });
      return [result.data];
    },
  },
});
```

### Pattern 5: Safe Access with Default Values

```typescript
const url = useNextjsUrlQuery<{
  selectedPetId?: number;
}>({
  returnSchema: [
    {
      name: 'selectedPetId',
      type: 'number',
    },
  ],
});

// Use optional chaining and nullish coalescing for safe access
const petId = url.query?.selectedPetId || undefined;

const pet = useGetPetById({
  petId, // undefined if not provided in URL
});
```

## Type Safety

The hook uses TypeScript generics for type safety. Always define the query parameter type as the generic:

```typescript
// ✅ Good - Type is defined
const url = useNextjsUrlQuery<{
  email: string;
}>({
  returnSchema: [{ name: 'email', type: 'string' }],
});

// ❌ Bad - No type definition
const url = useNextjsUrlQuery({
  returnSchema: [{ name: 'email', type: 'string' }],
});
```

## Key Properties of returnSchema

Each schema item defines how to parse a query parameter:

| Property | Type   | Required | Description                                 |
| -------- | ------ | -------- | ------------------------------------------- |
| `name`   | string | Yes      | The query parameter name                    |
| `type`   | string | Yes      | The data type: `'string'`, `'number'`, etc. |

## Real-World Examples from Codebase

### Example 1: Portrait Page Overview

```typescript
// Selecting variant from URL parameter
const url = useNextjsUrlQuery<{
  variantId: string;
}>({
  returnSchema: [
    {
      name: 'variantId',
      type: 'string',
    },
  ],
});

const { variant } = useGetProductVariantById({
  variantId: url.query?.variantId || productPortraits.variants[0].id,
});

// Update URL when variant changes
url.update({
  name: 'variantId',
  value: selectedProductVariant?.variant?.id,
});
```

### Example 2: Portrait Styles Category Filter

```typescript
// Filter portrait styles by category from URL
const url = useNextjsUrlQuery<{
  category: PortraitStyleSchema['category'];
}>({
  returnSchema: [
    {
      name: 'category',
      type: 'string',
    },
  ],
});

const category = url.query?.category;

const filterDataFn = category
  ? ({ data }) => ({
      data: data.filter((style) => style.category === category),
    })
  : undefined;
```

### Example 3: OAuth Callback Flow

```typescript
// Extract OAuth authorization code and state
const url = useNextjsUrlQuery<{
  code: string;
  state: string;
}>({
  returnSchema: [
    { name: 'code', type: 'string' },
    { name: 'state', type: 'string' },
  ],
});

// Automatically fetch token when both parameters exist
const res = useData({
  get: {
    fetcher: async () => {
      return exchangeCodeForToken({
        code: url.query?.code as string,
        state: url.query?.state as string,
      });
    },
  },
});
```

## Best Practices

1. **Always Define TypeScript Generics**: Provides compile-time type checking for query parameters
2. **Use Safe Access**: Use optional chaining (`url.query?.paramName`) to handle cases where parameters aren't loaded yet
3. **Provide Defaults**: Use nullish coalescing or ternary operators to provide fallback values
4. **Keep Schema Simple**: Only include parameters you actually need in the `returnSchema`
5. **Update Carefully**: Only call `url.update()` when user interaction changes the selection
6. **Handle Undefined**: Always account for cases where `url.query` might be `undefined`

## Use Cases

- **Product Selection**: Store selected product variant/option in URL
- **Filtering**: Apply category/tag filters via URL parameters
- **OAuth Flows**: Capture authorization codes and state parameters
- **Pagination**: Store current page number in URL
- **Search**: Maintain search query in URL for shareability
- **Tab Navigation**: Track which tab/section is currently selected
- **Multi-step Forms**: Store progress across form steps

## Browser Compatibility

Works with modern browsers that support the History API. Uses Next.js routing under the hood, so it's compatible with all Next.js supported environments.

## Performance Considerations

- Query parameter updates trigger URL rewrites but not full page reloads
- The hook memoizes query values to prevent unnecessary re-renders
- Safe to call multiple times in different components

## Related Utilities

- `useData`: For fetching data based on query parameters
- `useRouter` (Next.js): For programmatic navigation
- `@useweb/use-data`: Data fetching library that works well with this hook
