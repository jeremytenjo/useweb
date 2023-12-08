import React, { type ReactNode } from 'react'
import Typography, { type TypographyProps } from '@mui/material/Typography'

export type TextProps = {
  text: string | ReactNode
  tag?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'pre'
} & TypographyProps

/**
 * @example
 * <Text text='hello' />
 */
export default function Text({
  text,
  tag = 'p',
  variant = 'body1',
  ...props
}: TextProps) {
  return (
    <Typography component={tag} variant={variant} {...props}>
      {text as any}
    </Typography>
  )
}
