import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

export type LoadingSkeletonProps = {
  children: any
  sx?: BoxProps['sx']
  pauseAnimation?: boolean
}

function LoadingSkeleton(props: LoadingSkeletonProps) {
  return (
    <Box
      data-id='LoadingSkeleton'
      sx={{
        ...(props.sx || {}),
        '& [data-id="Shape"]': {
          background: props.pauseAnimation ? 'black' : `#f6f7f8`,
          backgroundImage: props.pauseAnimation
            ? 'none'
            : `linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%)`,
          backgroundRepeat: `no-repeat`,
          backgroundSize: `800px 104px`,
          display: `inline-block`,
          position: `relative`,
          WebkitAnimationDuration: `1s`,
          WebkitAnimationFillMode: `forwards`,
          WebkitAnimationIterationCount: `infinite`,
          WebkitAnimationName: `placeholderShimmer`,
          WebkitAnimationTimingFunction: `linear`,
        },

        '@-webkit-keyframes placeholderShimmer': props.pauseAnimation
          ? {}
          : {
              '0%': { backgroundPosition: `-468px 0` },
              '100%': { backgroundPosition: `468px 0` },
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
