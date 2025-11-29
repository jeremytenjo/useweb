import type React from 'react'
import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import LinearProgress from '@mui/material/LinearProgress'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Alert from '@mui/material/Alert'

import ConfirmationButton from '@useweb/ui/ConfirmationButton'
import ReactJson from './ReactJson/ReactJson'
import JSONToTS from './JSONToTS/JSONToTS'

export type FetchingUiProps<ResultProps = any, ExecProps = any> = {
  onClick?: any
  loading?: any
  error?: any
  result?: ResultProps
  loadingLabel?: string
  triggerLabel?: string
  resultComponent?: (props: { result: ResultProps }) => any
  triggerComponent?: (props: { exec: (props: ExecProps) => any }) => any
  func?: any
  enableExecuteConfirmation?: {
    message: any
  }
}

export default function FetchingUi<ResultProps = any, ExecProps = any>(
  props: FetchingUiProps<ResultProps, ExecProps>,
) {
  const [value, setValue] = useState(0)

  const isResultObject = typeof props.result === 'object'
  const showTSTypesTab = props.result && isResultObject && !Array.isArray(props.result)

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }

  const showComponent = props.resultComponent && props.result

  return (
    <Box
      data-id='FetchingUI'
      sx={{
        p: 2,
      }}
    >
      {props.triggerComponent ? (
        <Box sx={{ mb: 2 }}>
          <props.triggerComponent exec={props.onClick} />
        </Box>
      ) : props.enableExecuteConfirmation ? (
        <Box sx={{ mb: 2 }}>
          <ConfirmationButton
            triggerButtonProps={{
              name: 'Execute Button',
              label: props.triggerLabel || 'Execute',
              sx: {
                color: 'neutral.600',
                backgroundColor: 'neutral.100',
                border: 'none !important',
                boxShadow:
                  '0px 17px 80px rgba(0, 0, 0, 0.07), 0px 2.12866px 10.0172px rgba(0, 0, 0, 0.035)',
                '&:hover': {
                  boxShadow:
                    '0px 17px 80px rgba(0, 0, 0, 0.07), 0px 2.12866px 10.0172px rgba(0, 0, 0, 0.035)',
                  backgroundColor: 'neutral.100',
                },
              },
            }}
            acceptButtonProps={{
              acceptText: props.triggerLabel || 'Execute',
            }}
            fn={{
              fn: async () => {
                return props.onClick(undefined)
              },
            }}
            dialogProps={{
              children: props.enableExecuteConfirmation.message,
            }}
          />
        </Box>
      ) : (
        <Button
          name='Execute Button'
          onClick={() => {
            return props.onClick(undefined)
          }}
          sx={{
            mb: 2,
            color: 'neutral.600',
            backgroundColor: 'neutral.100',
            boxShadow:
              '0px 17px 80px rgba(0, 0, 0, 0.07), 0px 2.12866px 10.0172px rgba(0, 0, 0, 0.035)',
            '&:hover': {
              boxShadow:
                '0px 17px 80px rgba(0, 0, 0, 0.07), 0px 2.12866px 10.0172px rgba(0, 0, 0, 0.035)',
              backgroundColor: 'neutral.100',
            },
          }}
          variant='contained'
        >
          {props.triggerLabel || 'Execute'}
        </Button>
      )}

      {props.loading && (
        <Box sx={{ width: '100%', mb: 2 }}>
          {props.loadingLabel && (
            <Box
              component={'p'}
              sx={{
                mb: 1,
              }}
            >
              {props.loadingLabel}
            </Box>
          )}

          <LinearProgress sx={{ width: '100%' }} />
        </Box>
      )}

      {props.error && (
        <Alert
          severity='error'
          sx={{
            width: '100%',
          }}
        >
          {props?.func?.name && (
            <>
              {props.func.name}
              <br />
            </>
          )}
          {props.error.toString()}
        </Alert>
      )}

      <Box
        sx={{
          display: 'grid',
          gridAutoFlow: {
            xs: 'row',
            md: showComponent ? 'column' : 'row',
          },
          gridTemplateColumns: {
            md: showComponent ? '50%' : '100%',
          },
          gap: {
            md: '20px',
          },
        }}
      >
        {!!props.result && (
          <Box
            sx={{
              overflow: 'auto',
              height: {
                md: '100vh',
              },
              paddingBottom: {
                md: '50px',
              },
              '& .object-key-val': {
                overflow: 'auto',
              },
            }}
          >
            <Tabs
              data-id='FetchingUI_Tabs'
              value={value}
              onChange={handleChange}
              aria-label='Fetching UI Tabs'
            >
              <Tab label='Results' />
              {showTSTypesTab && <Tab label='Result TS Types' />}
            </Tabs>

            <TabPanel value={value} index={0}>
              {props.result && (
                <>{isResultObject ? <ReactJson json={props.result} /> : props.result}</>
              )}
            </TabPanel>

            {showTSTypesTab && (
              <TabPanel value={value} index={1}>
                <JSONToTS json={props.result} />
              </TabPanel>
            )}
          </Box>
        )}

        {showComponent && (
          <Box
            sx={{
              mt: '20px',
              overflow: 'auto',
              height: {
                md: '100vh',
              },
            }}
          >
            <props.resultComponent result={props.result} />
          </Box>
        )}
      </Box>
    </Box>
  )
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  )
}
