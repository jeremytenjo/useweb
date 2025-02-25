import React from 'react'
import Box from '@mui/material/Box'

import Text from '../../../../dataDisplay/Text/src'

export default function DesignSystemTypography({ variantNames = [] }) {
  const text = 'The quick brown fox jumps over the lazy dog.'

  return (
    <Box sx={{ padding: '10px' }}>
      {variantNames.map((variant) => {
        return (
          <Box key={variant} sx={{ padding: '10px' }}>
            <Text sx={{ marginBottom: '10px' }} text={variant} />
            <Text variant={variant} text={text} />
          </Box>
        )
      })}
    </Box>
  )
}
