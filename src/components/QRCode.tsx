import React, { useState } from "react"
import QRCode from "react-qr-code"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { QrCode, Download, Share2, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface QRCodeComponentProps {
  size?: number
  showDialog?: boolean
  className?: string
}

const QRCodeComponent: React.FC<QRCodeComponentProps> = ({
  size = 200,
  showDialog = true,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  /* ================================
     BRAND CONFIG (TDA COLLECTIONS)
  ================================= */
  const BASE_URL =
    import.meta.env.VITE_APP_URL || "https://tdacollections.com"

  const APP_NAME =
    import.meta.env.VITE_APP_NAME || "TDA Collections"

  const websiteUrl = BASE_URL.endsWith("/")
    ? `${BASE_URL}products`
    : `${BASE_URL}/products`

  /* ================================
     HANDLERS
  ================================= */
  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl)
      toast({
        title: "Link copied",
        description: "Product page link copied to clipboard.",
      })
    } catch {
      toast({
        title: "Copy failed",
        description: "Unable to copy the link.",
        variant: "destructive",
      })
    }
  }

  const handleDownloadQR = () => {
    const svg = document.getElementById("qr-code-svg")
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)

      const pngFile = canvas.toDataURL("image/png")
      const downloadLink = document.createElement("a")
      downloadLink.download = `${APP_NAME}-products-qr.png`
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = "data:image/svg+xml;base64," + btoa(svgData)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: APP_NAME,
          text: "Check out the latest drops from TDA Collections.",
          url: websiteUrl,
        })
      } catch {
        handleCopyUrl()
      }
    } else {
      handleCopyUrl()
    }
  }

  /* ================================
     QR UI
  ================================= */
  const QRCodeDisplay = () => (
    <div className="flex flex-col items-center space-y-4">
      <div className="p-4 bg-white rounded-lg border shadow-sm">
        <QRCode
          id="qr-code-svg"
          size={size}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          value={websiteUrl}
          viewBox="0 0 256 256"
        />
      </div>

      <div className="text-center">
        <p className="text-sm font-medium text-gray-800">
          Scan to explore {APP_NAME}
        </p>
        <p className="text-xs text-gray-500 break-all max-w-xs">
          {websiteUrl}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        <Button variant="outline" size="sm" onClick={handleCopyUrl}>
          <Copy className="w-4 h-4 mr-2" />
          Copy link
        </Button>

        <Button variant="outline" size="sm" onClick={handleDownloadQR}>
          <Download className="w-4 h-4 mr-2" />
          Download QR
        </Button>

        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>
    </div>
  )

  if (!showDialog) {
    return <div className={className}><QRCodeDisplay /></div>
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <QrCode className="w-4 h-4" />
          QR Code
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{APP_NAME} QR Code</DialogTitle>
          <DialogDescription>
            Scan to view our latest drops and collections.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 flex justify-center">
          <QRCodeDisplay />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default QRCodeComponent
