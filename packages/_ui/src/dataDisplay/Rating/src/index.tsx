import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import MuiRating, { type RatingProps as MuiRatingProps } from '@mui/material/Rating'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type RatingProps = MuiRatingProps & {
  shortStyle?: boolean
  reviewsAmount?: number
}

/**
 * [API](https://mui.com/material-ui/api/rating/)
 *
 * [Demo](https://mui.com/material-ui/react-rating/)
 *
 * @example
 * <Rating value={5} />
 */
export default function Rating(defaultProps: RatingProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<RatingProps>({
    defaultProps,
    componentName: 'Rating',
  })

  return !props.shortStyle ? (
    <MuiRating
      {...props}
      value={props.value === undefined ? 0 : props.value}
      sx={{
        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
    />
  ) : (
    <RatingShortStyle {...props} themeStyleOverrides={themeStyleOverrides} />
  )
}

const RatingShortStyle = (
  props: RatingProps & {
    themeStyleOverrides: BoxProps['sx']
  },
) => {
  return (
    <Box
      data-id='RatingShortStyle'
      sx={{
        display: 'flex',
        gap: '3px',
        alignItems: 'center',
        position: 'relative',
        ...(props.themeStyleOverrides || {}),
        ...((props.sx || {}) as any),
      }}
    >
      {/* Rating */}
      <Text
        data-id='RatingShortStyle_rating'
        text={props.value || 0}
        tag='p'
        sx={{
          fontWeight: '700',
          fontSize: '14px',
          ml: '16px',
          '&::before': {
            position: 'absolute',
            top: '1px',
            bottom: '0',
            left: '0px',
            margin: 'auto',
            // added svg to force it stay vertically centered in ios
            content: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' viewBox='0 0 14 14'%3E%3Cpath fill='%23FFBD59' d='M5.738.626c.336-.835 1.518-.835 1.855 0l1.291 3.201a.333.333 0 0 0 .282.208l3.244.265c.88.071 1.242 1.164.58 1.747l-2.462 2.165a.333.333 0 0 0-.106.322l.787 3.578c.197.894-.81 1.56-1.556 1.03l-2.794-1.99a.333.333 0 0 0-.387 0l-2.794 1.99c-.746.53-1.754-.136-1.557-1.03l.787-3.578a.333.333 0 0 0-.105-.322L.34 6.047C-.323 5.464.04 4.371.92 4.3l3.243-.265a.333.333 0 0 0 .282-.208L5.738.626Z'/%3E%3C/svg%3E")`,
          },
        }}
      />
      {/* Reviews Amount */}
      {(props.reviewsAmount || props.reviewsAmount === 0) && (
        <Text
          data-id='RatingShortStyle_reviewsAmount'
          text={`(${props.reviewsAmount.toLocaleString()})`}
          tag='p'
          sx={{
            fontWeight: '400',
            fontSize: '14px',
          }}
        />
      )}
    </Box>
  )
}
