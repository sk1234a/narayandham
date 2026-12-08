import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const normalizeHashRoute = () => {
  const known = ['/', '/properties', '/about', '/brochures', '/contact', '/admin', '/admin/login']
  const path = window.location.pathname
  let hash = window.location.hash

  // Preserve a valid hash route first (fixes mixed URLs like /properties#/brochures).
  if (hash && hash.startsWith('#/')) {
    // Keep the hash route as the source of truth.
  } else if (known.includes(path) && path !== '/') {
    hash = `#${path}`
  } else {
    hash = '#/'
  }

  const target = `${window.location.origin}/${hash}${window.location.search}`
  if (`${window.location.pathname}${window.location.hash}${window.location.search}` !== `/${hash}${window.location.search}`) {
    window.history.replaceState(null, '', target)
  }
}

normalizeHashRoute()
ReactDOM.createRoot(document.getElementById('root')).render(<HashRouter><App/></HashRouter>)
