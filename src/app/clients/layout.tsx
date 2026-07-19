import { AppShell } from '@/shared/layout'

/**
 * Layout do módulo `clients`. A aplicação roda sem autenticação — o CRUD de
 * clientes persiste via MSW + IndexedDB (Dexie).
 */
export default function ClientsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <AppShell>{children}</AppShell>
}
