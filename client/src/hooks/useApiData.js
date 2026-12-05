import { useCallback, useEffect, useState } from 'react'

export default function useApiData(loader, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    let active = true
    setData(null)
    setError('')
    setLoading(true)

    loader()
      .then(result => {
        if (active) setData(result)
      })
      .catch(requestError => {
        if (active) setError(requestError.message || 'Unable to load finance data.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [...dependencies, revision])

  const refresh = useCallback(() => setRevision(value => value + 1), [])

  return { data, loading, error, refresh }
}
