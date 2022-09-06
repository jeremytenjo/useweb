import React, { useEffect, useMemo, useState } from 'react'
import { useUrlReader } from '@useweb/url-reader'
import useEventListener from '@useweb/use-event-listener'

export type PixelPerfectProps = {
  designImage: string
  style?: any
  mediaQueryImages?: {
    size: number
    url: string
  }[]
  children: any
  hideOverlay?: boolean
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
        if (windowWidth >= mqImage.size) {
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

  return (
    <>
      {props.children}

      {!props.hideOverlay ? (
        <div
          data-id='PixelPerfect'
          style={{
            opacity: '0.2',
            position: 'fixed',
            pointerEvents: 'none',
            userSelect: 'none',
            top: '1rem',
            left: '1rem',
            zIndex: 2,

            ...(props.style || {}),
          }}
        >
          {file.result?.file && <img src={file.result.file} />}
        </div>
      ) : null}
    </>
  )
}
