import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import SvgIcon from '@mui/material/SvgIcon'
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
        ...(props.themeStyleOverrides || {}),
        ...((props.sx || {}) as any),
      }}
    >
      {/* Star */}
      <SvgIcon
        sx={{
          width: '17px',
          height: 'auto',
        }}
        data-id='StarIcon'
        className='MuiSvgIcon-root MuiSvgIcon-fontSizeInherit css-1vooibu-MuiSvgIcon-root'
        focusable='false'
        aria-hidden='true'
        viewBox='0 0 24 24'
        data-testid='StarIcon'
      >
        <path d='M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'></path>
      </SvgIcon>
      {/* Rating */}
      <Text
        data-id='RatingShortStyle_rating'
        text={props.value || 0}
        tag='p'
        sx={{
          fontWeight: '700',
          fontSize: '14px',
        }}
      />
      {/* Reviews Amount */}
      {props.reviewsAmount && (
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
