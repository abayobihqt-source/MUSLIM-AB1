// Muslim — Profile Context (name, email, picture, joinDate, Founder detection)
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../services/storage.js'

const PROFILE_KEY = 'profile'
const FOUNDER_EMAIL = 'abayobihqt@gmail.com'

const DEFAULT_PROFILE = {
  name: '',
  email: '',
  picture: '', // data URL
  joinDate: null // ISO string, set on first creation
}

const ProfileContext = createContext(null)

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const stored = loadJSON(PROFILE_KEY, null)
    const merged = { ...DEFAULT_PROFILE, ...(stored || {}) }
    // Set joinDate on first creation
    if (!merged.joinDate) merged.joinDate = new Date().toISOString()
    return merged
  })

  useEffect(() => {
    saveJSON(PROFILE_KEY, profile)
  }, [profile])

  // Founder detection — auto-unlocks when email matches
  const isFounder = useMemo(() => {
    return Boolean(profile.email && profile.email.trim().toLowerCase() === FOUNDER_EMAIL)
  }, [profile.email])

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }))
  }, [])

  const setName = useCallback((name) => {
    setProfile((prev) => ({ ...prev, name: name || '' }))
  }, [])

  const setEmail = useCallback((email) => {
    setProfile((prev) => ({ ...prev, email: email || '' }))
  }, [])

  const setPicture = useCallback((picture) => {
    setProfile((prev) => ({ ...prev, picture: picture || '' }))
  }, [])

  const clearProfile = useCallback(() => {
    setProfile({ ...DEFAULT_PROFILE, joinDate: new Date().toISOString() })
  }, [])

  const value = useMemo(
    () => ({
      profile,
      name: profile.name,
      email: profile.email,
      picture: profile.picture,
      joinDate: profile.joinDate,
      hasName: Boolean(profile.name && profile.name.trim().length > 0),
      isFounder,
      updateProfile,
      setName,
      setEmail,
      setPicture,
      clearProfile
    }),
    [profile, isFounder, updateProfile, setName, setEmail, setPicture, clearProfile]
  )

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within <ProfileProvider>')
  return ctx
}

export default ProfileContext
