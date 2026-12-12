import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { students as seedStudents } from '../data/students.js'

const StudentContext = createContext(null)
const STORAGE_KEY = 'lab3-students'
const FAV_KEY = 'lab3-favorites'

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => loadStored(STORAGE_KEY, null))
  const [isLoading, setIsLoading] = useState(() => loadStored(STORAGE_KEY, null) === null)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [favorites, setFavorites] = useState(() => loadStored(FAV_KEY, []))

  // Simulate initial fetch only when there is no persisted data.
  useEffect(() => {
    if (students !== null) return undefined
    const timer = setTimeout(() => {
      setStudents(seedStudents)
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Persist students & favorites.
  useEffect(() => {
    if (students === null) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    } catch {
      /* ignore */
    }
  }, [students])

  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites))
    } catch {
      /* ignore */
    }
  }, [favorites])

  const filteredStudents = useMemo(() => {
    const list = students ?? []
    const needle = query.trim().toLowerCase()
    if (!needle) return list
    return list.filter(
      (s) =>
        s.name.toLowerCase().includes(needle) ||
        s.major.toLowerCase().includes(needle),
    )
  }, [students, query])

  const sortedStudents = useMemo(() => {
    if (sortBy === 'name') {
      return [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'gpa') {
      return [...filteredStudents].sort((a, b) => b.gpa - a.gpa)
    }
    return filteredStudents
  }, [filteredStudents, sortBy])

  function toggleFavorite(studentId) {
    setFavorites((current) =>
      current.includes(studentId)
        ? current.filter((id) => id !== studentId)
        : [...current, studentId],
    )
  }

  function addStudent(student) {
    setStudents((current) => [student, ...(current ?? [])])
  }

  function removeStudent(studentId) {
    setStudents((current) => (current ?? []).filter((s) => s.id !== studentId))
    setFavorites((current) => current.filter((id) => id !== studentId))
  }

  const value = useMemo(
    () => ({
      students: students ?? [],
      isLoading,
      query,
      setQuery,
      sortBy,
      setSortBy,
      favorites,
      toggleFavorite,
      addStudent,
      removeStudent,
      filteredStudents,
      sortedStudents,
    }),
    [students, isLoading, query, sortBy, favorites, filteredStudents, sortedStudents],
  )

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

export function useStudents() {
  const ctx = useContext(StudentContext)
  if (!ctx) throw new Error('useStudents must be used within StudentProvider')
  return ctx
}
