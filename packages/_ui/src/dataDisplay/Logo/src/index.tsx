import type { BoxProps } from '@useweb/ui/Box'
import Image from '@useweb/ui/Image'

export type LogoProps = {
  width?: string
  height?: string
  sx?: BoxProps['sx']
  onClick?: () => void
}

/**
 * @example
 * <Logo />
 */
export default function Logo(props: LogoProps) {
  return (
    <Image
      src={`/images/logo/logo.svg`}
      alt={`Official Logo`}
      width={60}
      height={60}
      onClick={props.onClick}
      sx={{
        width: props.width || '100px',
        height: props.height || 'auto',

        ...props.sx,
      }}
    />
  )
}
