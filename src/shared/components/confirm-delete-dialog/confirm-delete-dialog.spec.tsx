import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { ConfirmDeleteDialog } from './confirm-delete-dialog.component'
import type { ConfirmDeleteDialogParams } from './confirm-delete-dialog.types'

const baseProps: ConfirmDeleteDialogParams = {
  open: true,
  title: 'Excluir cliente',
  message: 'Tem certeza?',
  confirmLabel: 'Excluir',
  cancelLabel: 'Cancelar',
  onConfirm: jest.fn(),
  onCancel: jest.fn(),
}

const renderDialog = (props: Partial<ConfirmDeleteDialogParams> = {}) =>
  render(<ConfirmDeleteDialog {...baseProps} {...props} />)

describe('ConfirmDeleteDialog', () => {
  it('não renderiza o diálogo quando open é false', () => {
    renderDialog({ open: false })
    expect(screen.queryByTestId('confirm-delete-dialog')).not.toBeInTheDocument()
  })

  it('renderiza título e mensagem quando aberto', () => {
    renderDialog()
    expect(screen.getByTestId('confirm-delete-dialog')).toBeInTheDocument()
    expect(screen.getByText('Excluir cliente')).toBeInTheDocument()
    expect(screen.getByText('Tem certeza?')).toBeInTheDocument()
  })

  it('dispara onConfirm ao clicar em confirmar', async () => {
    const onConfirm = jest.fn()
    renderDialog({ onConfirm })
    await userEvent.click(screen.getByTestId('confirm-delete-button'))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('dispara onCancel ao clicar em cancelar', async () => {
    const onCancel = jest.fn()
    renderDialog({ onCancel })
    await userEvent.click(screen.getByText('Cancelar'))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})
