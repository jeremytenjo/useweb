import React, { useEffect, useMemo, useState } from 'react'
import { useUrlReader } from '@useweb/url-reader'
import useEventListener from '@useweb/use-event-listener'
import useKeyPress from '@useweb/use-key-press'

export type PixelPerfectProps = {
  assets: {
    width: number
    url: string
  }[]
  style?: any
  hide?: boolean
  fillViewportWidth?: boolean
}

export default function PixelPerfect(props: PixelPerfectProps) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [hide, setHide] = useState(props.hide)

  useKeyPress('p', () => setHide((c) => !c))

  useEventListener('resize', () => {
    setWindowWidth(window.innerWidth)
  })

  const url = useMemo(() => {
    let urlToUse = props.assets[0].url

    props.assets.forEach((mqImage) => {
      if (windowWidth >= mqImage.width) {
        urlToUse = mqImage.url
      }
    })

    return urlToUse
  }, [props.assets, windowWidth])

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

  return !hide ? (
    <div data-id='PixelPerfect' style={wrapperStyles}>
      {file.result?.src && <img src={file.result.src} style={imgStyles as any} />}
    </div>
  ) : null
}
