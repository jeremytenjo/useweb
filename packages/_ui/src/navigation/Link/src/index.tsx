/* eslint-disable @typescript-eslint/ban-ts-comment */
import * as React from 'react'
// https://nextjs.org/docs/api-reference/next/link
import type { LinkProps as NextLinkProps } from 'next/link'
import NextLink from 'next/link'
import type { LinkProps as MuiLinkProps } from '@mui/material/Link'
import MuiLink from '@mui/material/Link'
import { styled } from '@mui/material/styles'

// Add support for the sx prop for consistency with the other branches.
const Anchor = styled('a')({})

interface NextLinkComposedProps
  extends Omit<NextLinkProps, 'href' | 'as' | 'onClick' | 'onMouseEnter'> {
  to: NextLinkProps['href']
  linkAs?: NextLinkProps['as']
  dynamicHref?: DynamicHrefProps
}

export const NextLinkComposed = React.forwardRef<
  HTMLAnchorElement,
  NextLinkComposedProps
>(function NextLinkComposed(props, ref) {
  const {
    to,
    linkAs,
    replace,
    scroll,
    shallow,
    prefetch,
    locale,
    dynamicHref,
    ...other
  } = props

  return (
    <NextLink
      href={dynamicHref || to}
      prefetch={prefetch}
      as={linkAs}
      replace={replace}
      scroll={scroll}
      shallow={shallow}
      onNavigate={props.onNavigate}
      passHref
      locale={locale}
      legacyBehavior
    >
      <Anchor ref={ref} {...other} />
    </NextLink>
  )
})

type DynamicHrefProps = {
  pathname: string
  query: {
    [key: string]: string | undefined | string[]
  }
}

export type LinkProps = {
  as?: NextLinkProps['as']
  href: NextLinkProps['href']
  linkAs?: NextLinkProps['as'] // Useful when the as prop is shallow by styled().
  sx?: MuiLinkProps['sx']
  newTab?: boolean
  onNavigate?: NextLinkComposedProps['onNavigate']

  //  dynamicHref example
  // dynamicHref: {
  //   pathname: '/my-games/[gameId]/sponsorships',
  //   query: { gameId: router.query.gameId },
  // },
  dynamicHref?: DynamicHrefProps
} & Omit<NextLinkComposedProps, 'to' | 'linkAs' | 'href'> &
  Omit<MuiLinkProps, 'href' | 'nonce' | 'onResize' | 'onResizeCapture'>

export type LinkComponent = React.ForwardRefExoticComponent<
  LinkProps & React.RefAttributes<HTMLAnchorElement>
>

// A styled version of the Next.js Link component:
// https://nextjs.org/docs/api-reference/next/link
// https://github.com/mui/material-ui/blob/461c04bad5e1c840a5c51193fe5a6a699725f877/examples/nextjs-with-typescript/src/Link.tsx
const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(props, ref) {
  const {
    as,
    href,
    linkAs: linkAsProp,
    locale,
    prefetch,
    replace,
    scroll,
    shallow,
    newTab,
    sx = {},
    ...other
  } = props

  const newTabProps = newTab
    ? {
        rel: 'noopener',
        target: '_blank',
      }
    : {}

  const linkAs = linkAsProp || as
  const nextjsProps = { to: href, linkAs, replace, scroll, shallow, prefetch, locale }

  return (
    <MuiLink
      component={NextLinkComposed}
      ref={ref}
      {...nextjsProps}
      sx={{
        textDecoration: 'none',
        color: 'currentColor',
        '&:active': {
          color: 'currentColor',
        },
        pointerEvents: Boolean(nextjsProps?.to) ? 'auto' : 'none',
        ...sx,
      }}
      {...newTabProps}
      {...other}
    />
  )
}) as LinkComponent

export default Link

// converts /my-games/[gameId]/sponsorships to /my-games/123/sponsorships bases on the query object
export const replaceSlugsWithQueries = (props: {
  dynamicHref: LinkProps['dynamicHref']
}) => {
  const newStringArray: string[] = []
  const split = props?.dynamicHref?.pathname.split('/') || []

  split?.forEach((s) => {
    if (s.startsWith('[') && s.endsWith(']')) {
      const slug = s.replace('[', '').replace(']', '')
      const query = props?.dynamicHref?.query?.[slug]
      if (query) {
        newStringArray.push(query as string)
      }
    } else {
      newStringArray.push(s)
    }
  })
  const newString = newStringArray.join('/')

  return newString
}
