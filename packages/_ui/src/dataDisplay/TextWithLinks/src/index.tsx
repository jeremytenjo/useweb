import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Link from '@useweb/ui/Link'
import Text from '@useweb/ui/Text'

export type TextWithLinksProps = {
  content: (Partial<TextWithLinksTextSchema> & Partial<TextWithLinksLinkSchema>)[]
  sx?: BoxProps['sx']
  textSx?: BoxProps['sx']
  linkSx?: BoxProps['sx']
}

/**
 * @example
 * <TextWithLinks />
 */
export default function TextWithLinks(props: TextWithLinksProps) {
  return (
    <Box
      data-id='TextWithLinks'
      sx={{
        ...props.sx,
      }}
    >
      {props.content.map((item, index) => {
        return (
          <React.Fragment key={index}>
            {item.text && (
              <Text
                text={item.text.text}
                tag='span'
                sx={{
                  fontWeight: '500',
                  ...props.textSx,
                }}
              />
            )}

            {item.link && (
              <Link
                href={item.link.href}
                sx={{
                  fontWeight: '600',
                  textDecoration: 'underline',
                  color: 'primary.main',
                  mx: '4px',
                  ...props.linkSx,
                }}
              >
                {item.link.text}
              </Link>
            )}
          </React.Fragment>
        )
      })}
    </Box>
  )
}

type TextWithLinksTextSchema = {
  text: {
    text: string
  }
}

type TextWithLinksLinkSchema = {
  link: {
    href: string
    text: string
  }
}
