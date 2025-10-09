import React, { useMemo } from 'react'
import { type NextRouter } from 'next/router'
import { useRouter } from 'next/compat/router'
import Text from '@useweb/ui/Text'
import Link, { type LinkProps } from '@useweb/ui/Link'
import { useComponentUiTheme } from '@useweb/ui-theme'
import { usePathname } from 'next/navigation'

export type NavLinkProps = {
  href: string
  label?: any
  icon?: any
  sx?: LinkProps['sx']
  textSx?: LinkProps['sx']
  iconColorProp?: 'fill' | 'stroke'
  exact?: boolean
  'data-id'?: string
  onClick?: () => void
  scroll?: boolean
  activeSx?: LinkProps['sx']
  disabled?: boolean
  isActiveFn?: (props: { router: NextRouter }) => {
    isActive: boolean
  }
  isActiveColor?: string
  isInactiveColor?: string
}

export default function NavLink(defaultProps: NavLinkProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<NavLinkProps>({
    defaultProps,
    componentName: 'NavLink',
  })
  const router = useRouter()
  const pathname = usePathname() || ''

  const isActive = useMemo(() => {
    return props.isActiveFn
      ? props.isActiveFn({ router }).isActive
      : getIsUrlActive({
          href: props.href,
          pathname: pathname
            ? pathname
            : typeof window !== 'undefined'
            ? window.location.pathname
            : router?.pathname,
          exact: props.exact,
        })
  }, [props.isActiveFn, props.href, props.exact, router?.pathname, pathname])

  const isActiveColor = props.isActiveColor || 'primary.dark'
  const isInactiveColor = props.isInactiveColor || 'gray.dark'

  return (
    <Link
      data-id={props['data-id'] || 'NavLink'}
      href={props.href}
      onClick={props.onClick}
      scroll={props.scroll}
      sx={{
        '& path': {
          [props.iconColorProp || 'stroke']: isActive
            ? isActiveColor || 'red'
            : isInactiveColor || 'red',
        },
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        ...themeStyleOverrides,
        ...(props.sx || {}),
        ...((isActive ? props.activeSx || {} : {}) as any),
        ...(props.disabled ? { pointerEvents: 'none' } : {}),
      }}
    >
      {props.icon || (
        <Text
          text={props.label}
          sx={{
            color: isActive ? isActiveColor : isInactiveColor,
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: '16.94318199157715px',
            textAlign: 'left',
            ...(props.textSx || {}),
          }}
        />
      )}
    </Link>
  )
}

export type GetIsUrlActiveProps = {
  href: string
  pathname: string
  exact?: boolean
}

export function getIsUrlActive(props: GetIsUrlActiveProps) {
  const isHomeHref = props.href === '/'
  const comparableHref = isHomeHref ? '/home' : props.href

  let isActive = false

  if (!isHomeHref) {
    if (props.exact) {
      isActive = props?.pathname === comparableHref
    } else {
      isActive = props?.pathname?.includes(comparableHref)
    }
  }

  if (props.href === '/' && props?.pathname === '/') {
    isActive = true
  }

  return isActive
}
