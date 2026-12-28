import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface LightboxProps {
  open: boolean
  src: string
  alt: string
  caption?: string
  onClose: () => void
}

export function Lightbox({ open, src, alt, caption, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-label={alt}
      className="lightbox-dialog"
    >
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#DCE7F2] p-4 sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#123B67] shadow-md border border-[#DCE7F2] hover:bg-[#F3F8FC] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center justify-center bg-[#F3F8FC] rounded-xl p-4 sm:p-8 min-h-[280px] sm:min-h-[420px]">
          <img
            src={src}
            alt={alt}
            className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg"
          />
        </div>

        {caption && (
          <p className="mt-4 text-center text-sm font-medium text-[#172C42]">
            {caption}
          </p>
        )}
      </div>
    </dialog>
  )
}
