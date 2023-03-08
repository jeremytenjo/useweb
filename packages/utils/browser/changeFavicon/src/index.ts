import { useEffect } from 'react'

export type ChangeFaviconProps = { iconUrl: string }

export default function changeFavicon(props: ChangeFaviconProps) {
  const link: any =
    window.document.querySelector("link[rel*='icon']") ||
    window.document.createElement('link')

  link.type = 'image'
  link.rel = 'shortcut icon'
  link.href = props.iconUrl

  window.document.getElementsByTagName('head')[0].appendChild(link)
}

export const useFaviconWithAlert = (
  props: {
    showAlertIcon?: boolean
    iconUrl?: string
    alertIconUrl?: string
  } = {},
) => {
  const {
    iconUrl = '/images/logo/logo.svg',
    alertIconUrl = '/images/logo/logo-with-alert.svg',
  } = props

  useEffect(() => {
    if (props.showAlertIcon !== undefined) {
      const updatedIconUrl = props.showAlertIcon ? alertIconUrl : iconUrl

      changeFavicon({
        iconUrl: updatedIconUrl,
      })
    }
  }, [props.showAlertIcon])

  const showAlertIcon = () => {
    changeFavicon({
      iconUrl: alertIconUrl,
    })
  }

  const showIconUrl = () => {
    changeFavicon({
      iconUrl: iconUrl,
    })
  }

  return {
    showAlertIcon,
    showIconUrl,
  }
}
