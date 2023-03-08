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
