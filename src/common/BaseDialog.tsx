import type React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
interface BaseDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
  title: string
  description: string
  children: React.ReactNode
  maxWidth?: string
  maxHeight?: string
  showFooter?: boolean
}

const BaseDialog = ({
  open,
  setOpen,
  title,
  description,
  children,
  maxWidth = "max-w-2xl",
  maxHeight = "max-h-[70vh]",
}: BaseDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={`${maxWidth} ${maxHeight} flex flex-col`}>
        <DialogHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div className="flex-1">
            <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
            <DialogDescription className="text-sm text-[#717182] mt-1">{description}</DialogDescription>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto pr-2 py-2">
          <div className="space-y-4">
            {children}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default BaseDialog;
