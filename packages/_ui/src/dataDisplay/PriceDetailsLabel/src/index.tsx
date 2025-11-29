import type React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type PriceDetailsLabelProps = {
  priceDollars: number
  comparisonPriceDollars?: number
  sx?: BoxProps['sx']
  row?: boolean
  discountLabel?: React.ReactNode
  priceSx?: BoxProps['sx']
  comparisonPriceSx?: BoxProps['sx']
  salePercentageSx?: BoxProps['sx']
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
  const hasSale =
    Boolean(props.comparisonPriceDollars) && props.priceDollars < comparisonPriceDollars
  const saleDiscountPercentage = hasSale
    ? Math.round(((comparisonPriceDollars - priceDollars) / comparisonPriceDollars) * 100)
    : 0
  const showDiscountLabel = Boolean(props.discountLabel && props.comparisonPriceDollars)

  return (
    <Box
      data-id='PriceDetailsLabel'
      sx={{
        display: 'grid',
        gap: 1,
        alignItems: 'center',
        gridTemplateAreas: props.row
          ? hasSale
            ? showDiscountLabel
              ? `"PriceDetailsLabelSalePercentage"
                 "PriceDetailsLabelDiscountLabel"
                 "PriceDetailsLabelPrice"
                 "PriceDetailsLabelComparisonPrice"
                 `
              : `"PriceDetailsLabelSalePercentage"
                 "PriceDetailsLabelPrice"
                 "PriceDetailsLabelComparisonPrice"
                 `
            : showDiscountLabel
              ? `"PriceDetailsLabelPrice"
               "PriceDetailsLabelDiscountLabel"`
              : `"PriceDetailsLabelPrice"`
          : hasSale
            ? showDiscountLabel
              ? `"PriceDetailsLabelPrice PriceDetailsLabelComparisonPrice PriceDetailsLabelSalePercentage"
               "PriceDetailsLabelDiscountLabel PriceDetailsLabelDiscountLabel PriceDetailsLabelDiscountLabel"`
              : `"PriceDetailsLabelPrice PriceDetailsLabelComparisonPrice PriceDetailsLabelSalePercentage"`
            : showDiscountLabel
              ? `"PriceDetailsLabelPrice"
             "PriceDetailsLabelDiscountLabel"`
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
        text={
          priceDollars === 0
            ? 'Free'
            : `$${priceDollars.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
        }
        tag='span'
        sx={{
          fontSize: '18px',
          fontWeight: '500',
          ...props.priceSx,
        }}
      />

      {hasSale && (
        <>
          <Text
            data-id='PriceDetailsLabelComparisonPrice'
            text={`$${comparisonPriceDollars.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`}
            tag='p'
            sx={{
              gridArea: 'PriceDetailsLabelComparisonPrice',
              fontSize: props.row ? '15px' : '13px',
              fontWeight: '500',
              color: 'neutral.200',
              textDecoration: 'line-through',
              mt: props.row ? '-10px' : 0,
              ...props.comparisonPriceSx,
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
              ...props.salePercentageSx,
            }}
          />
        </>
      )}

      {showDiscountLabel && (
        <Box
          data-id='PriceDetailsLabelDiscountLabel'
          sx={{
            gridArea: 'PriceDetailsLabelDiscountLabel',
            justifySelf: props.row ? 'end' : 'start',
            mt: !props.row ? '-5px' : 0,
          }}
        >
          {props.discountLabel}
        </Box>
      )}
    </Box>
  )
}
