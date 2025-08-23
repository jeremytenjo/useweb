import React, { useState, useRef } from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Button from '@useweb/ui/Button'
import QRCode from 'react-qr-code'
import assert from '@useweb/assert'

export type QrCodeGeneratorProps = {
  defaultUrl?: string
  size?: number
  onGenerate?: (props: { dataUrl: string; url: string }) => void
  showDownloadButton?: boolean
  centerImage?: {
    src: string
    size?: number
    borderRadius?: number
  }
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H'
  backgroundColor?: string
  foregroundColor?: string
}

export default function QrCodeGenerator(props: QrCodeGeneratorProps) {
  assert<QrCodeGeneratorProps>({ props, requiredProps: [] })

  const defaultUrl = props.defaultUrl || ''
  const size = props.size || 256
  const showDownloadButton = props.showDownloadButton ?? true
  const backgroundColor = props.backgroundColor || '#ffffff'
  const foregroundColor = props.foregroundColor || '#000000'
  const errorCorrectionLevel = props.errorCorrectionLevel || 'M'

  const qrRef = useRef<HTMLDivElement>(null)
  const [url, setUrl] = useState(defaultUrl)
  const [error, setError] = useState<string | null>(null)
  const [showQr, setShowQr] = useState(!!defaultUrl)
  const [downloadFormat, setDownloadFormat] = useState<'svg' | 'png'>('svg')

  const handleGenerate = () => {
    if (!url.trim()) {
      setError('Please enter a URL')
      return
    }

    // Validate URL format
    try {
      new URL(url.trim())
    } catch {
      setError('Please provide a valid website URL')
      return
    }

    setError(null)
    setShowQr(true)

    // Call onGenerate callback if provided
    if (props.onGenerate) {
      // We'll generate a data URL from the SVG for the callback
      setTimeout(() => {
        const svgElement = qrRef.current?.querySelector('svg')
        if (svgElement) {
          const dataUrl = svgToDataUrl(svgElement)
          props.onGenerate!({ dataUrl, url: url.trim() })
        }
      }, 100)
    }
  }

  const handleDownload = () => {
    const svgElement = qrRef.current?.querySelector('svg')
    if (!svgElement) return

    if (downloadFormat === 'svg') {
      // Download as SVG
      const svgData = new XMLSerializer().serializeToString(svgElement)
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })

      const link = document.createElement('a')
      link.download = `qr-code-${Date.now()}.svg`
      link.href = URL.createObjectURL(svgBlob)

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      URL.revokeObjectURL(link.href)
    } else {
      // Download as PNG
      const svgData = new XMLSerializer().serializeToString(svgElement)
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(svgBlob)

      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')

      if (!ctx) return

      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, size, size)

        const link = document.createElement('a')
        link.download = `qr-code-${Date.now()}.png`
        link.href = canvas.toDataURL('image/png')

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        URL.revokeObjectURL(url)
      }
      img.src = url
    }
  }

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleGenerate()
    }
  }

  return (
    <Box
      data-id='QrCodeGenerator'
      sx={{
        display: 'grid',
        gap: 3,
        padding: 3,
        maxWidth: '500px',
        margin: '0 auto',
      }}
    >
      <Text text='QR Code Generator' variant='h4' sx={{ textAlign: 'center' }} />

      <Box sx={{ display: 'grid', gap: 2 }}>
        <Text text='Website URL:' variant='body1' />
        <Box
          component='input'
          type='url'
          placeholder='https://example.com'
          sx={{
            padding: '12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '16px',
            width: '100%',
            boxSizing: 'border-box',
          }}
          {...({
            value: url,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value),
            onKeyPress: handleKeyPress,
          } as any)}
        />
      </Box>

      <Button
        name='generate-qr-code'
        onClick={handleGenerate}
        disabled={!url.trim()}
        variant='contained'
        sx={{ width: '100%' }}
      >
        Generate QR Code
      </Button>

      {error && (
        <Box
          sx={{
            padding: 2,
            backgroundColor: '#ffebee',
            border: '1px solid #f44336',
            borderRadius: '4px',
          }}
        >
          <Text text={error} sx={{ color: '#d32f2f' }} />
        </Box>
      )}

      {showQr && url.trim() && (
        <Box
          ref={qrRef}
          sx={{
            display: 'grid',
            gap: 2,
            justifyItems: 'center',
            padding: 2,
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
          }}
        >
          <QRCode
            value={url.trim()}
            size={size}
            level={errorCorrectionLevel}
            bgColor={backgroundColor}
            fgColor={foregroundColor}
            style={{
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}
          />

          {showDownloadButton && (
            <Box sx={{ display: 'grid', gap: 2, width: '100%' }}>
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Text text='Download Format:' variant='body2' />
                <Box
                  component='select'
                  sx={{
                    padding: '8px 12px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                  }}
                  {...({
                    value: downloadFormat,
                    onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                      setDownloadFormat(e.target.value as 'svg' | 'png'),
                  } as any)}
                >
                  <option value='svg'>SVG (Vector)</option>
                  <option value='png'>PNG (Raster)</option>
                </Box>
              </Box>

              <Button
                name='download-qr-code'
                onClick={handleDownload}
                variant='outlined'
                sx={{ width: '100%' }}
              >
                Download {downloadFormat.toUpperCase()}
              </Button>
            </Box>
          )}
        </Box>
      )}
    </Box>
  )
}

// Helper function to convert SVG to data URL
function svgToDataUrl(svgElement: SVGElement): string {
  const svgData = new XMLSerializer().serializeToString(svgElement)
  return `data:image/svg+xml;base64,${btoa(svgData)}`
}
