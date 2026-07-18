import { useEffect } from 'react'

import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { GlobalLoadingOverlay } from './loading-overlay.component'
import { useGlobalLoading } from './use-global-loading.hook'

const meta: Meta<typeof GlobalLoadingOverlay> = {
  title: 'shared/loading/GlobalLoadingOverlay',
  component: GlobalLoadingOverlay,
}

export default meta

type Story = StoryObj<typeof GlobalLoadingOverlay>

const ActiveOverlay = () => {
  const { show, hide } = useGlobalLoading()
  useEffect(() => {
    show()
    return () => hide()
  }, [show, hide])
  return <GlobalLoadingOverlay />
}

export const Hidden: Story = {
  render: () => <GlobalLoadingOverlay />,
}

export const Visible: Story = {
  render: () => <ActiveOverlay />,
}
