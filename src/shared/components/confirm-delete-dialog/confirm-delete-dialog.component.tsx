'use client'

import { AlertDialog, Button } from '@heroui/react'

import type { ConfirmDeleteDialogParams } from './confirm-delete-dialog.types'

export const ConfirmDeleteDialog = ({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  isPending = false,
  onConfirm,
  onCancel,
}: ConfirmDeleteDialogParams) => {
  return (
    <AlertDialog.Root
      isOpen={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onCancel()
      }}
    >
      <AlertDialog.Backdrop isDismissable isKeyboardDismissDisabled={false}>
        <AlertDialog.Container>
          <AlertDialog.Dialog data-testid="confirm-delete-dialog">
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>{title}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>{message}</AlertDialog.Body>
            <AlertDialog.Footer>
              <Button variant="outline" onPress={onCancel}>
                {cancelLabel}
              </Button>
              <Button variant="danger" isPending={isPending} onPress={onConfirm} data-testid="confirm-delete-button">
                {confirmLabel}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog.Root>
  )
}
