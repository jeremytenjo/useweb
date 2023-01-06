'use client'
import React from 'react'
import MuiRating, { type RatingProps as MuiRatingProps } from '@mui/material/Rating'

export type RatingProps = MuiRatingProps

/**
 * [API](https://mui.com/material-ui/api/avatar/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar/)
 *
 * @example
 * <Rating />
 */
export default function Rating(props: RatingProps) {
  return <MuiRating {...props} />
}
