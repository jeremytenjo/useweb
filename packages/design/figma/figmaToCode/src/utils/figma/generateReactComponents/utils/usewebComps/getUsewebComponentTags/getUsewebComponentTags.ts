export type GetUsewebComponentTagsProps = {
  name: string
  match: string
  formatHrefText?: (props: { hrefText: string }) => string
  childWrapperOpenTag?: string
  childWrapperCloseTag?: string
}

export default function getUsewebComponentTags(props: GetUsewebComponentTagsProps) {
  const formatHrefTextFn = (p) => {
    return p.hrefText
  }
  const formatHrefText = props.formatHrefText || formatHrefTextFn
  const childWrapperOpenTag = props.childWrapperOpenTag || ''
  const childWrapperCloseTag = props.childWrapperCloseTag || ''

  const matches = props.match.toLowerCase().includes(props.name.toLowerCase())
  const componentName = `Useweb${props.name}`

  const openTag = matches
    ? `<${componentName} href={'/${formatHrefText({
        hrefText: props.match.toLocaleLowerCase().replace(props.name.toLowerCase(), ''),
      })}'}>${childWrapperOpenTag}`.trim()
    : ''
  const closeTag = matches ? `${childWrapperCloseTag}</${componentName}>` : ''

  return {
    openTag,
    closeTag,
  }
}

export type GetUsewebComponentTagsReturn = ReturnType<typeof getUsewebComponentTags>
