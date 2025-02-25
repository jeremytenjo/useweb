import React, { useEffect, useMemo, useState } from 'react'
import { useUrlReader } from '@useweb/url-reader'
import useEventListener from '@useweb/use-event-listener'
import useKeyPress from '@useweb/use-key-press'
import Box, { type BoxProps } from '@mui/material/Box'

export type PixelPerfectProps = {
  assets: {
    width: number
    url: string
  }[]
  sx?: BoxProps['sx']
  hide?: boolean
  fillViewportWidth?: boolean
}

export default function PixelPerfect(props: PixelPerfectProps) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [hide, setHide] = useState(props.hide)

  useKeyPress('p', () => {
    return setHide((c) => {
      return !c
    })
  })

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
    if (Boolean(url)) {
      file.exec({ url })
    }
  }, [url])

  const wrapperStyles: PixelPerfectProps['sx'] = {
    opacity: '0.2',
    position: 'absolute',
    pointerEvents: 'none',
    userSelect: 'none',
    zIndex: 2,
    ...(props.fillViewportWidth ? { width: '100%' } : {}),
    ...(props.sx || {}),
  }
  const imgStyles = {
    pointerEvents: 'none',
    userSelect: 'none',
    ...(props.fillViewportWidth ? { width: '100%' } : {}),
  }

  return !hide ? (
    <Box data-id='PixelPerfect' sx={wrapperStyles}>
      {Boolean(file.result?.src) && (
        <img src={file?.result.src} style={imgStyles as any} />
      )}
    </Box>
  ) : null
}
