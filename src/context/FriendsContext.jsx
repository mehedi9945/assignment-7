import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import friendsData from '../data/friends.json'

const FriendsContext = createContext(null)

export function FriendsProvider({ children }) {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)
  const [timeline, setTimeline] = useState([])
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const storedTimeline = window.localStorage.getItem('friendship-timeline')
    if (storedTimeline) {
      try {
        setTimeline(JSON.parse(storedTimeline))
      } catch (error) {
        setTimeline([])
      }
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setFriends(friendsData)
      setLoading(false)
    }, 650)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('friendship-timeline', JSON.stringify(timeline))
  }, [timeline])

  useEffect(() => {
    if (!toast) return undefined
    const toastTimer = window.setTimeout(() => setToast(null), 3000)
    return () => window.clearTimeout(toastTimer)
  }, [toast])

  const notify = (message) => setToast({ message })

  const addTimelineEntry = ({ friendId, friendName, type }) => {
    const date = new Date().toISOString()
    const title = `${type[0].toUpperCase() + type.slice(1)} with ${friendName}`
    const entry = {
      id: `${friendId}-${Date.now()}`,
      friendId,
      friendName,
      type,
      date,
      title,
    }
    setTimeline((current) => [entry, ...current])
    notify(`${title} added to timeline`)
  }

  const value = useMemo(
    () => ({
      friends,
      loading,
      timeline,
      toast,
      addTimelineEntry,
      notify,
    }),
    [friends, loading, timeline, toast],
  )

  return <FriendsContext.Provider value={value}>{children}</FriendsContext.Provider>
}

export function useFriends() {
  const context = useContext(FriendsContext)
  if (!context) {
    throw new Error('useFriends must be used inside FriendsProvider')
  }
  return context
}
