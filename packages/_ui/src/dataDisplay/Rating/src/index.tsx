import React from 'react'
import MuiRating, { type RatingProps as MuiRatingProps } from '@mui/material/Rating'

export type RatingProps = MuiRatingProps

/**
 * [API](https://mui.com/material-ui/api/rating/)
 *
 * [Demo](https://mui.com/material-ui/react-rating/)
 *
 * @example
 * <Rating value={5} />
 */
export default function Rating(props: RatingProps) {
  return <MuiRating {...props} value={props.value === undefined ? 0 : props.value} />
}
