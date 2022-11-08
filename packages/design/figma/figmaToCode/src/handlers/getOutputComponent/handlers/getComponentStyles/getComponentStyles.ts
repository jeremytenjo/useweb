export type GetComponentStyles = { figmaComponent: any }

export default function getComponentStyles(props: GetComponentStyles) {
  const componentStyles: any = {
    display: 'grid',
  }

  for (const [key, value] of Object.entries(props.figmaComponent)) {
    const styleValue: any = value

    if (props.figmaComponent.name === 'FeedbackForm') {
      console.log({ key, styleValue })
    }

    if (key.includes('padding')) {
      componentStyles[key] = `${styleValue}px`
    }

    if (key.includes('cornerRadius')) {
      componentStyles.borderRadius = `${styleValue}px`
    }

    if (key.includes('backgroundColor')) {
      componentStyles.backgroundColor = `rgba(${styleValue.r}, ${styleValue.g}, ${styleValue.b}, ${styleValue.a})`
    }

    if (key.includes('effects')) {
      styleValue.forEach((effectStyle) => {
        if (effectStyle.type === 'BACKGROUND_BLUR') {
          componentStyles.backdropFilter = `blur(${effectStyle.radius / 2}px)`
        }
      })
    }
  }

  return JSON.stringify(componentStyles)
}
