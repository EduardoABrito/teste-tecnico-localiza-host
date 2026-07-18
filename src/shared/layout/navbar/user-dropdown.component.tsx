'use client'

import { signIn, signOut, useSession } from 'next-auth/react'

import { Avatar, Button, Dropdown, DropdownItem } from '@heroui/react'
import { ChevronDown, KeyRound, LogIn, LogOut } from 'lucide-react'

import { openKeycloakPasswordChange } from '@/shared/auth/utils'
import { useTranslate } from '@/shared/i18n'

import { styles } from './user-dropdown.styles'
import { UserDropdownSkeleton } from './user-dropdown-skeleton.component'

export const UserDropdown = () => {
  const { data: session, status } = useSession()
  const translate = useTranslate('common.navbar')
  const user = session?.user

  const handleSignOut = () => signOut()
  const handleUpdatePassword = () => openKeycloakPasswordChange()

  if (status === 'loading') {
    return <UserDropdownSkeleton />
  }

  if (!user) {
    return (
      <Button variant="primary" onPress={() => signIn('keycloak')} data-testid="signin-button">
        <LogIn size={16} />
        {translate('signIn')}
      </Button>
    )
  }

  return (
    <Dropdown>
      <Dropdown.Trigger>
        <div className={styles.trigger()}>
          <Avatar>
            <Avatar.Image src={user.avatarUrl ?? undefined} alt={user.name ?? 'User Avatar'} />
            <Avatar.Fallback>{user.name ? user.name.charAt(0) : 'U'}</Avatar.Fallback>
          </Avatar>
          <p className={styles.greeting()}>{translate('greeting', { name: user.name ?? '' })}</p>
          <ChevronDown size={16} className={styles.chevron()} />
        </div>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu aria-label="User Actions">
          <DropdownItem key="user-collapse" className={styles.userItem()} textValue="User">
            <div className="flex flex-row items-center gap-3 py-2">
              <Avatar>
                <Avatar.Image src={user.avatarUrl ?? undefined} alt={user.name ?? 'User Avatar'} />
                <Avatar.Fallback>{user.name ? user.name.charAt(0) : 'U'}</Avatar.Fallback>
              </Avatar>
              <div className="flex flex-col">
                <p className="font-semibold">{user.name ?? 'User'}</p>
                <p className={styles.email()}>{user.email}</p>
              </div>
            </div>
          </DropdownItem>
          <DropdownItem
            key="update-password"
            className={styles.actionItem()}
            onPress={handleUpdatePassword}
            textValue={translate('changePassword')}
          >
            <KeyRound size={16} />
            {translate('changePassword')}
          </DropdownItem>
          <DropdownItem
            key="logout"
            data-testid="logout-button"
            className={styles.actionItem()}
            onPress={handleSignOut}
            textValue={translate('signOut')}
          >
            <LogOut size={16} />
            {translate('signOut')}
          </DropdownItem>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  )
}
