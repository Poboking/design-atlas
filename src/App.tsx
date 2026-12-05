import { useEffect, useState } from 'react'
import { Gallery } from './gallery/Gallery'
import { ReagleDemo } from './demos/reagle/ReagleDemo'
import { NovaDemo } from './demos/nova/NovaDemo'
import { VitalsDemo } from './demos/vitals/VitalsDemo'
import { FloorDemo } from './demos/floor/FloorDemo'

const ROUTES = ['gallery', 'reagle', 'nova', 'vitals', 'floor'] as const
export type Route = (typeof ROUTES)[number]

function readRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '')
  return (ROUTES as readonly string[]).includes(raw) ? (raw as Route) : 'gallery'
}

export function navigate(route: Route) {
  window.location.hash = route === 'gallery' ? '/' : `/${route}`
}

export function App() {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === 'reagle') return <ReagleDemo />
  if (route === 'nova') return <NovaDemo />
  if (route === 'vitals') return <VitalsDemo />
  if (route === 'floor') return <FloorDemo />
  return <Gallery />
}
