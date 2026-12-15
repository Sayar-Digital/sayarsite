import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { APP_ORIGIN } from '../config'

// Auth and legal pages retain one owner in the merchant app.
export function AppRedirect() {
  const { pathname, search, hash } = useLocation()
  const target = `${APP_ORIGIN}${pathname}${search}${hash}`
  useEffect(() => { globalThis.location.replace(target) }, [target])
  return <p>Continue to <a href={target}>Sayar</a>.</p>
}
