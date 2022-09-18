import React, { useEffect, useMemo, useState } from 'react'
import { useUrlReader } from '@useweb/url-reader'
import useEventListener from '@useweb/use-event-listener'

export type PixelPerfectProps = {
  designImage: string
  style?: any
  mediaQueryImages?: {
    width: number
    url: string
    fillViewportWidth?: boolean
  }[]
  hideOverlay?: boolean
  fillViewportWidth?: boolean
}

export default function PixelPerfect(props: PixelPerfectProps) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEventListener('resize', () => {
    setWindowWidth(window.innerWidth)
  })

  const url = useMemo(() => {
    let url = props.designImage

    if (props.mediaQueryImages) {
      let urlToUse = props.designImage

      props.mediaQueryImages.forEach((mqImage) => {
        if (windowWidth >= mqImage.width) {
          urlToUse = mqImage.url
        }
      })

      url = urlToUse
    }

    return url
  }, [props.designImage, props.mediaQueryImages, windowWidth])

  const file = useUrlReader()

  useEffect(() => {
    file.exec({ url })
  }, [url])

  const wrapperStyles = {
    opacity: '0.2',
    position: 'fixed',
    pointerEvents: 'none',
    userSelect: 'none',
    zIndex: 2,
    ...(props.fillViewportWidth ? { width: '100%' } : {}),
    ...(props.style || {}),
  }
  const imgStyles = {
    pointerEvents: 'none',
    userSelect: 'none',
    ...(props.fillViewportWidth ? { width: '100%' } : {}),
  }

  return !props.hideOverlay ? (
    <div data-id='PixelPerfect' style={wrapperStyles}>
      {file.result?.src && <img src={file.result.src} style={imgStyles} />}
    </div>
  ) : null
}
