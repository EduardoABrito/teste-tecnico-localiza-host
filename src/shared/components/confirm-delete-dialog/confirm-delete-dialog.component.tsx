'use client'

import { Button } from '@heroui/react'

import { styles } from './confirm-delete-dialog.styles'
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
  if (!open) return null

  return (
    <div
      className={styles.backdrop()}
      role="dialog"
      aria-modal="true"
      data-testid="confirm-delete-dialog"
      onClick={onCancel}
    >
      <div className={styles.dialog()} onClick={(event) => event.stopPropagation()}>
        <h2 className={styles.title()}>{title}</h2>
        <p className={styles.message()}>{message}</p>
        <div className={styles.actions()}>
          <Button variant="outline" onPress={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="danger" isPending={isPending} onPress={onConfirm} data-testid="confirm-delete-button">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
