import { AppShell } from '@/shared/layout'

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <AppShell>{children}</AppShell>
}
