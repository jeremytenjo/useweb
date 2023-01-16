import React, { useCallback } from 'react'
import Box from '@mui/material/Box'

export default function Dot({
  index,
  isActive = false,
  dotColorInactive,
  dotColorActive,
  dot: DotCustom,
  onClick,
}) {
  const handleClick = useCallback(() => {
    onClick(index)
  }, [index, onClick])

  return (
    <Box
      onClick={handleClick}
      sx={{
        display: 'flex',
        margin: '0 5px',
        cursor: 'pointer',
      }}
    >
      {DotCustom ? (
        <DotCustom isActive={isActive} />
      ) : (
        <Box
          sx={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: isActive ? dotColorActive : dotColorInactive,
          }}
        />
      )}
    </Box>
  )
}
