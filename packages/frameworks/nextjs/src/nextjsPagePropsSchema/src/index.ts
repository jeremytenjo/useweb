export type NextjsPagePropsSchema<
  ParamsSchema extends {
    [key: string]: string
  },
> = {
  params: Promise<ParamsSchema>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}
