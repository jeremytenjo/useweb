import React from 'react'
import Box from '@mui/material/Box'

export default function ArrowButton({ type, hidden = false, CustomBtn, onClick }) {
  return (
    <Box
      className='carousel_arrow'
      hidden={hidden}
      onClick={onClick}
      sx={{
        '@media screen and (max-width: 767px)': {
          display: 'none',
        },
      }}
    >
      {CustomBtn ? (
        typeof CustomBtn === 'function' ? (
          <CustomBtn />
        ) : (
          CustomBtn
        )
      ) : (
        <Box
          sx={{
            position: 'absolute',
            top: 'calc(50% - 17.5px)',
            height: '35px',
            width: '35px',
            background: '#fff',
            borderRadius: '50%',
            boxShadow: '0 0 5px 0 #0009',
            zIndex: 10,
            cursor: 'pointer',
            fontSize: '10px',
            opacity: 0.6,
            transition: 'opacity 0.25s',
            left: type === 'prev' ? '5px' : 'initial',
            right: type === 'next' ? '5px' : 'initial',

            '&:hover': { opacity: 1 },

            '&::before': {
              content: "''",
              height: '10px',
              width: '10px',
              background: 'transparent',
              borderTop: '2px solid #000',
              borderRight: '2px solid #000',
              display: 'inline-block',
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform:
                type === 'prev'
                  ? 'translate(-25%, -50%) rotate(-135deg)'
                  : 'translate(-75%, -50%) rotate(45deg)',
            },
          }}
        />
      )}
    </Box>
  )
}
