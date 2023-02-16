import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

export type LoadingSkeletonProps = {
  children: any
  sx?: BoxProps['sx']
  pauseAnimation?: boolean
  devMode?: boolean
}

function LoadingSkeleton(props: LoadingSkeletonProps) {
  return (
    <Box
      data-id='LoadingSkeleton'
      sx={{
        ...(props.sx || {}),
        '& [data-id="Shape"]': {
          backgroundColor: props.devMode ? '#000000' : `#f6f6f6`,
          animation: props.pauseAnimation ? 'none' : 'blink 2s infinite both',
        },

        '@keyframes blink': {
          '0%, 50%, 100%': { opacity: 1 },
          '25%, 75%': { opacity: 0.5 },
        },
      }}
    >
      {props.children}
    </Box>
  )
}

export type ShapeProps = {
  sx?: BoxProps['sx']
}

function Shape(props: ShapeProps) {
  return <Box data-id='Shape' sx={props.sx} />
}

LoadingSkeleton.Shape = Shape

export default LoadingSkeleton
