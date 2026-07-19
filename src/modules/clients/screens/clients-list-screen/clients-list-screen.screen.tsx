'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Button, buttonVariants, Pagination } from '@heroui/react'
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs'
import { useDebouncedCallback } from 'use-debounce'

import { ConfirmDeleteDialog } from '@/shared/components'
import { useLocale, useTranslate } from '@/shared/i18n'

import { ClientCardList, ClientCardListSkeleton } from '../../components/client-card'
import { PAGINATION } from '../../constants'
import { useClientMutations } from '../../hooks/useClientMutations.hook'
import { useClients } from '../../hooks/useClients.hook'
import type { Client } from '../../types/client.types'
import { styles } from './clients-list-screen.styles'

export const ClientsListScreen = () => {
  const { list } = useLocale('clients')
  const translate = useTranslate('clients')
  const router = useRouter()
  const [search, setSearch] = useQueryState('search', parseAsString.withDefault('').withOptions({ history: 'replace' }))
  const [searchInput, setSearchInput] = useState(search)
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1).withOptions({ history: 'replace' }))
  const [pendingDelete, setPendingDelete] = useState<Client | null>(null)

  const debouncedSetSearch = useDebouncedCallback((value: string) => {
    setSearch(value || null)
    setPage(null)
  }, PAGINATION.DEBOUNCE_MS)

  const { data, isLoading, isError, refetch } = useClients({
    filters: { search },
    pagination: { page, perPage: PAGINATION.PAGE_SIZE },
  })
  const { remove, isPending } = useClientMutations()

  const items = data.items
  const { totalPages } = data

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return
    await remove(pendingDelete.id)
    setPendingDelete(null)
  }

  return (
    <div className={styles.container()}>
      <header className={styles.header()}>
        <div>
          <h1 className={styles.title()}>{list.title}</h1>
          <p className={styles.subtitle()}>{list.subtitle}</p>
        </div>
        <Link href="/clients/new" className={buttonVariants({ variant: 'primary' })} data-testid="new-client-button">
          {list.newClient}
        </Link>
      </header>

      <input
        type="search"
        className={styles.search()}
        placeholder={list.searchPlaceholder}
        value={searchInput}
        onChange={(event) => {
          setSearchInput(event.target.value)
          debouncedSetSearch(event.target.value)
        }}
        data-testid="clients-search"
      />

      {isLoading && <ClientCardListSkeleton />}

      {isError && (
        <div className={styles.errorWrapper()}>
          <p className={styles.errorTitle()}>{list.errorTitle}</p>
          <Button variant="outline" onPress={() => refetch()}>
            {list.errorRetry}
          </Button>
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && <p className={styles.empty()}>{list.empty}</p>}

      {!isLoading && !isError && items.length > 0 && (
        <>
          <ClientCardList
            clients={items}
            actionLabels={list.actions}
            onEdit={(client) => router.push(`/clients/${client.id}/edit`)}
            onDelete={(client) => setPendingDelete(client)}
          />

          <Pagination data-testid="clients-pagination">
            <Pagination.Summary>{translate('list.pagination.info', { page, totalPages })}</Pagination.Summary>
            <Pagination.Content>
              <Pagination.Item>
                <Pagination.Previous isDisabled={page <= 1} onPress={() => setPage(page - 1 > 1 ? page - 1 : null)}>
                  <Pagination.PreviousIcon />
                  <span>{list.pagination.previous}</span>
                </Pagination.Previous>
              </Pagination.Item>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Pagination.Item key={p}>
                  <Pagination.Link isActive={p === page} onPress={() => setPage(p === 1 ? null : p)}>
                    {p}
                  </Pagination.Link>
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Next isDisabled={page >= totalPages} onPress={() => setPage(page + 1)}>
                  <span>{list.pagination.next}</span>
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          </Pagination>
        </>
      )}

      <ConfirmDeleteDialog
        open={pendingDelete !== null}
        title={translate('delete.title')}
        message={pendingDelete ? translate('delete.message', { name: pendingDelete.name }) : ''}
        confirmLabel={translate('delete.confirm')}
        cancelLabel={translate('delete.cancel')}
        isPending={isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
