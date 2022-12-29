export type GetUsewebComponentTagsProps = {
  name: string
  match: string
  formatHrefText?: (props: { hrefText: string }) => string
}

export default function getUsewebComponentTags(props: GetUsewebComponentTagsProps) {
  const formatHrefTextFn = (p) => p.hrefText
  const formatHrefText = props.formatHrefText || formatHrefTextFn
  const matches = props.match.toLowerCase().includes(props.name.toLowerCase())
  const componentName = `Useweb${props.name}`

  const openTag = matches
    ? `<${componentName} href={'/${formatHrefText({
        hrefText: props.match.toLocaleLowerCase().replace(props.name.toLowerCase(), ''),
      })}'}>`
    : ''
  const closeTag = matches ? `</${componentName}>` : ''

  return {
    openTag,
    closeTag,
  }
}

export type GetUsewebComponentTagsReturn = ReturnType<typeof getUsewebComponentTags>
