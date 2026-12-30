import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'learnnest_auth_user_v1'

function computeInitials(name, email) {
  const source = (name || '').trim() || (email || '').split('@')[0] || 'LN'
  const parts = source
    .replace(/[^a-zA-Z0-9\s._-]/g, '')
    .split(/[\s._-]+/)
    .filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

function loadStoredUser() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.email) return null
    const accountType =
      parsed.accountType === 'organization' ? 'organization' : 'individual'
    const name =
      typeof parsed.name === 'string' && parsed.name.trim()
        ? parsed.name.trim()
        : parsed.email.split('@')[0]
    const ssoVerified =
      accountType === 'organization' ? Boolean(parsed.ssoVerified) : false
    const recoveryEmail =
      typeof parsed.recoveryEmail === 'string' ? parsed.recoveryEmail.trim() : ''
    const orgRole =
      accountType === 'organization' && parsed.orgRole === 'admin' ? 'admin' : 'learner'
    const activeWorkspace =
      accountType === 'organization'
        ? parsed.activeWorkspace === 'personal'
          ? 'personal'
          : 'organization'
        : 'personal'
    return {
      name,
      email: String(parsed.email),
      accountType,
      ...(accountType === 'organization' && parsed.organizationName
        ? { organizationName: String(parsed.organizationName) }
        : {}),
      ssoVerified,
      recoveryEmail,
      orgRole,
      activeWorkspace,
      initials:
        typeof parsed.initials === 'string' && parsed.initials.trim()
          ? parsed.initials.trim().slice(0, 2).toUpperCase()
          : computeInitials(name, parsed.email),
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
      selectedGoal:
        typeof parsed.selectedGoal === 'string' && parsed.selectedGoal.trim()
          ? parsed.selectedGoal.trim()
          : null,
    }
  } catch {
    return null
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      } else {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [user])

  const openAuthModal = useCallback(() => {
    setIsAuthModalOpen(true)
  }, [])

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false)
  }, [])

  const login = useCallback(
    ({
      name,
      email,
      accountType = 'individual',
      organizationName,
      ssoVerified = false,
      recoveryEmail = '',
      orgRole = 'learner',
      activeWorkspace,
    }) => {
      const cleanEmail = (email || '').trim()
      if (!cleanEmail) return
      const normalizedType = accountType === 'organization' ? 'organization' : 'individual'
      const fallbackName = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ')
      const cleanName = (name || '').trim() || fallbackName.replace(/\b\w/g, (c) => c.toUpperCase())
      const cleanOrg = normalizedType === 'organization' ? (organizationName || '').trim() : ''
      const normalizedRole =
        normalizedType === 'organization' && orgRole === 'admin' ? 'admin' : 'learner'
      const normalizedWorkspace =
        normalizedType === 'organization'
          ? activeWorkspace === 'personal'
            ? 'personal'
            : 'organization'
          : 'personal'

      setUser({
        name: cleanName,
        email: cleanEmail,
        accountType: normalizedType,
        ...(cleanOrg ? { organizationName: cleanOrg } : {}),
        ssoVerified: normalizedType === 'organization' ? Boolean(ssoVerified) : false,
        recoveryEmail: typeof recoveryEmail === 'string' ? recoveryEmail.trim() : '',
        orgRole: normalizedRole,
        activeWorkspace: normalizedWorkspace,
        initials: computeInitials(cleanName, cleanEmail),
        onboardingCompleted: false,
        selectedGoal: null,
      })
      setIsAuthModalOpen(false)
    },
    []
  )

  const loginWithSSO = useCallback((provider) => {
    const providerKey = String(provider || 'Google').toLowerCase()
    const profiles = {
      google: {
        name: 'Aarav Sharma',
        email: 'aarav.sharma@gmail.com',
      },
      facebook: {
        name: 'Priya Nair',
        email: 'priya.nair@facebook.com',
      },
      apple: {
        name: 'Rohan Mehta',
        email: 'rohan.mehta@icloud.com',
      },
    }
    const profile = profiles[providerKey] || {
      name: 'LearnNest Learner',
      email: `learner@${providerKey}.com`,
    }

    setUser({
      name: profile.name,
      email: profile.email,
      accountType: 'individual',
      ssoVerified: false,
      recoveryEmail: '',
      orgRole: 'learner',
      activeWorkspace: 'personal',
      initials: computeInitials(profile.name, profile.email),
      onboardingCompleted: false,
      selectedGoal: null,
    })
    setIsAuthModalOpen(false)
  }, [])

  const completeOnboarding = useCallback((goal) => {
    const cleanGoal = typeof goal === 'string' && goal.trim() ? goal.trim() : null
    setUser((prev) =>
      prev
        ? {
            ...prev,
            onboardingCompleted: true,
            selectedGoal: cleanGoal,
          }
        : prev
    )
  }, [])

  const skipOnboarding = useCallback(() => {
    setUser((prev) =>
      prev
        ? {
            ...prev,
            onboardingCompleted: true,
          }
        : prev
    )
  }, [])

  const updateProfile = useCallback(({ name, organizationName }) => {
    setUser((prev) => {
      if (!prev) return prev
      const nextName =
        typeof name === 'string' && name.trim() ? name.trim() : prev.name
      const nextOrg =
        prev.accountType === 'organization'
          ? typeof organizationName === 'string'
            ? organizationName.trim()
            : prev.organizationName || ''
          : ''

      const updated = {
        ...prev,
        name: nextName,
        initials: computeInitials(nextName, prev.email),
      }
      if (prev.accountType === 'organization') {
        if (nextOrg) {
          updated.organizationName = nextOrg
        } else {
          delete updated.organizationName
        }
      }
      return updated
    })
  }, [])

  const updateRecoveryEmail = useCallback((email) => {
    const cleanEmail = typeof email === 'string' ? email.trim() : ''
    setUser((prev) =>
      prev
        ? {
            ...prev,
            recoveryEmail: cleanEmail,
          }
        : prev
    )
  }, [])

  const switchWorkspace = useCallback((workspace) => {
    const nextWorkspace = workspace === 'organization' ? 'organization' : 'personal'
    setUser((prev) => {
      if (!prev) return prev
      if (nextWorkspace === 'organization' && prev.accountType !== 'organization') {
        return prev
      }
      return {
        ...prev,
        activeWorkspace: nextWorkspace,
      }
    })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      login,
      loginWithSSO,
      logout,
      updateProfile,
      updateRecoveryEmail,
      switchWorkspace,
      completeOnboarding,
      skipOnboarding,
      isAuthenticated: Boolean(user),
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
    }),
    [
      user,
      login,
      loginWithSSO,
      logout,
      updateProfile,
      updateRecoveryEmail,
      switchWorkspace,
      completeOnboarding,
      skipOnboarding,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return ctx
}
