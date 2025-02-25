// https://buildui.com/recipes/animated-tabs
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Box from '@useweb/ui/Box'

export type TabsProps = {
  tabs: {
    id: string
    label: string
  }[]
}

/**
 * @example
 * <Tabs tabs={[
    { id: 'world', label: 'World' },
    { id: 'ny', label: 'N.Y.' },]}
 */
export default function Tabs(props: TabsProps) {
  const [activeTab, setActiveTab] = useState(props.tabs[0].id)

  return (
    <div
      style={{
        display: 'flex',
        marginLeft: '0.25rem',
        gap: '8px',
      }}
    >
      {props.tabs.map((tab) => {
        return (
          <Box
            component={'button'}
            key={tab.id}
            onClick={() => {
              return setActiveTab(tab.id)
            }}
            style={{
              ...(activeTab === tab.id
                ? {}
                : {
                    '&:hover': {
                      color: '#ffffff',
                    },
                  }),
              WebkitTapHighlightColor: 'transparent',
              position: 'relative',
              paddingTop: '0.375rem',
              paddingBottom: '0.375rem',
              paddingLeft: '0.75rem',
              paddingRight: '0.75rem',
              transitionProperty:
                'background-color, border-color, color, fill, stroke, opacity, box-shadow, transform',
              color: '#ffffff',
              fontSize: '0.875rem',
              lineHeight: '1.25rem',
              fontWeight: '500',
              borderRadius: '3px',
              border: 'none',
            }}
          >
            {activeTab === tab.id && (
              <motion.span
                layoutId='bubble'
                style={{
                  borderRadius: '3px',
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  bottom: '0',
                  left: '0',
                  zIndex: '10',
                  backgroundColor: '#ffffff',
                  mixBlendMode: 'difference',
                }}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            {tab.label}
          </Box>
        )
      })}
    </div>
  )
}
