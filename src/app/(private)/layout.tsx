import { AppShell } from '@/shared/layout'

export default function PrivatePageLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <AppShell>{children}</AppShell>
}
