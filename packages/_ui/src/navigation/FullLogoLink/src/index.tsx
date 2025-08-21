import React from 'react'
import Image from '@useweb/ui/Image'
import Link, { LinkProps } from '@useweb/ui/Link'

export type FullLogoLinkProps = {
  width?: string
  sx?: LinkProps['sx']
  onClick?: () => void
  href?: string
}

/**
 * @example
 * <FullLogoLink />
 */
export default function FullLogoLink(props: FullLogoLinkProps) {
  return (
    <Link
      data-id='FullLogoLink'
      sx={{
        display: 'grid',
        ...(props.sx ?? {}),
      }}
      onClick={props?.onClick}
      href={props?.href || '/'}
    >
      <Image
        src={'/images/logo/logo-full.svg'}
        alt='Official Logo'
        width={100}
        height={100}
        sx={{
          width: props.width || '200px',
          height: 'auto',
          display: ['none', 'block'],
        }}
      />

      <Image
        src={'/images/logo/logo.svg'}
        alt='Official Logo'
        width={100}
        height={100}
        sx={{
          width: props.width || '200px',
          height: 'auto',
          display: ['block', 'none'],
        }}
      />
    </Link>
  )
}
