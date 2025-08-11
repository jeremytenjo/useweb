import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type PriceDetailsLabelProps = {
  priceDollars: number
  comparisonPriceDollars?: number
  sx?: BoxProps['sx']
}

/**
 * @example
 * <PriceDetailsLabel />
 */
export default function PriceDetailsLabel(defaultProps: PriceDetailsLabelProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<PriceDetailsLabelProps>({
    defaultProps,
    componentName: 'PriceDetailsLabel',
  })
  const priceDollars = props.priceDollars || 0
  const comparisonPriceDollars = props.comparisonPriceDollars || 0
  const hasSale = Boolean(props.comparisonPriceDollars)
  const saleDiscountPercentage = hasSale
    ? Math.round(((comparisonPriceDollars - priceDollars) / comparisonPriceDollars) * 100)
    : 0

  return (
    <Box
      data-id='PriceDetailsLabel'
      sx={{
        display: 'flex',
        gap: 1,
        alignItems: 'center',
        ...themeStyleOverrides,
        ...props.sx,
      }}
    >
      <Box
        data-id='PriceDetailsLabelPrice'
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
        }}
      >
        <Text
          text='$'
          tag='span'
          sx={{
            fontSize: '22px',
            fontWeight: '500',
          }}
        />
        <Text
          text={Math.floor(priceDollars).toString()}
          tag='span'
          sx={{
            fontSize: '22px',
            fontWeight: '500',
          }}
        />
        <Text
          text={`${(priceDollars % 1).toFixed(2).slice(2)}`}
          tag='span'
          sx={{
            fontSize: '13px',
            fontWeight: '500',
            lineHeight: 1,
          }}
        />
      </Box>

      {hasSale && (
        <>
          <Text
            data-id='PriceDetailsLabelComparisonPrice'
            text={`$${comparisonPriceDollars.toFixed(2).toLocaleString()}`}
            tag='p'
            sx={{
              fontSize: '13px',
              fontWeight: '500',
              color: 'neutral.200',
              textDecoration: 'line-through',
            }}
          />

          <Text
            data-id='PriceDetailsLabelSalePercentage'
            text={`${saleDiscountPercentage}% off`}
            tag='p'
            sx={{
              fontSize: '13px',
              fontWeight: '700',
              backgroundColor: '#A0E193',
              borderRadius: '20px',
              px: 1,
              py: 0.5,
              color: 'neutral.600',
              width: 'fit-content',
              whiteSpace: 'nowrap',
            }}
          />
        </>
      )}
    </Box>
  )
}
