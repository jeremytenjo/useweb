import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type PriceDetailsLabelProps = {
  priceDollars: number
  comparisonPriceDollars?: number
  sx?: BoxProps['sx']
  row?: boolean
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
        display: 'grid',
        gap: 1,
        alignItems: 'center',
        gridTemplateAreas: props.row
          ? hasSale
            ? `"PriceDetailsLabelSalePercentage"
               "PriceDetailsLabelPrice"
               "PriceDetailsLabelComparisonPrice"
               `
            : `"PriceDetailsLabelPrice"`
          : hasSale
          ? `"PriceDetailsLabelPrice PriceDetailsLabelComparisonPrice PriceDetailsLabelSalePercentage"`
          : `"PriceDetailsLabelPrice"`,
        justifyItems: props.row ? 'end' : 'start',
        textAlign: props.row ? 'right' : 'left',
        justifyContent: props.row ? 'end' : 'start',

        ...themeStyleOverrides,
        ...props.sx,
      }}
    >
      <Text
        data-id='PriceDetailsLabelPrice'
        text={`$${priceDollars.toFixed(2).toLocaleString()}`}
        tag='span'
        sx={{
          fontSize: '22px',
          fontWeight: '500',
        }}
      />

      {hasSale && (
        <>
          <Text
            data-id='PriceDetailsLabelComparisonPrice'
            text={`$${comparisonPriceDollars.toFixed(2).toLocaleString()}`}
            tag='p'
            sx={{
              gridArea: 'PriceDetailsLabelComparisonPrice',
              fontSize: props.row ? '15px' : '13px',
              fontWeight: '500',
              color: 'neutral.200',
              textDecoration: 'line-through',
              mt: props.row ? '-10px' : 0,
            }}
          />

          <Text
            data-id='PriceDetailsLabelSalePercentage'
            text={`${saleDiscountPercentage}% off`}
            tag='p'
            sx={{
              gridArea: 'PriceDetailsLabelSalePercentage',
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
