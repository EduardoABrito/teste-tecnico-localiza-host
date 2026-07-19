export type ConfirmDeleteDialogParams = {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  cancelLabel: string
  isPending?: boolean
  onConfirm: () => void
  onCancel: () => void
}
