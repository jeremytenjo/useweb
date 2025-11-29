import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Avatar from '@useweb/ui/Avatar'
import Menu, { type MenuProps } from '@useweb/ui/Menu'
import IconButton from '@useweb/ui/IconButton'

export type ProfilePhotoMenuProps = {
  photoUrl: string | null | undefined
  alt: string | undefined
  items: MenuProps['items']
  triggerSx?: BoxProps['sx']
}

/**
 * @example
 * <ProfilePhotoMenu />
 */
export default function ProfilePhotoMenu(props: ProfilePhotoMenuProps) {
  return (
    <React.Fragment>
      <Menu
        id='ProfilePhotoMenu'
        triggerComponent={
          <Box
            data-id='ProfilePhotoMenu'
            sx={{
              display: 'flex',
              alignItems: 'center',
              textAlign: 'center',
              ...props.triggerSx,
            }}
          >
            <IconButton
              name='ProfilePhotoMenuButton'
              data-id='ProfilePhotoMenuButton'
              sx={{
                backgroundColor: 'neutral.300',
              }}
            >
              <Avatar
                data-id='ProfilePhotoMenuAvatar'
                src={props.photoUrl || ''}
                alt={props.alt || ''}
                sx={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '16px',
                  border: '2px solid',
                  borderColor: 'neutral.300',
                }}
                imgProps={{
                  quality: 5,
                }}
              />
            </IconButton>
          </Box>
        }
        slotProps={{
          paper: {
            id: 'ProfilePhotoMenuPaper',
            elevation: 0,
            sx: {
              overflow: 'visible',
              minWidth: '215px',

              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&:before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        items={props.items || []}
      />
    </React.Fragment>
  )
}
