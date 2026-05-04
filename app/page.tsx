'use client'

import { useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'

/**
 * Parámetros de autenticación que el MF espera via profileAuthParamsSchema.
 * Cambiar estos valores para probar con distintos usuarios.
 */
const MF_ORIGIN = 'http://localhost:3000'

const AUTH_PARAMS =
  '?token=imyrqUrpxMtGfouEAhmyXZYGaHAlBLPVuAtBjwtb09B63B0F06F8CBE5CD86B8047925BBB853D2075104F57415E05281E198CB264CC93769D54EEC1AF8AE' +
  '&clientId=150003390' +
  '&company=01' +
  '&operator=01'

const PROFILE_URL    = MF_ORIGIN + '/app/teapuesto/perfil'    + AUTH_PARAMS
const POPUPS_URL = MF_ORIGIN + '/app/teapuesto/perfil/popups' + AUTH_PARAMS

export default function HomePage() {
  const profileRef = useRef<HTMLIFrameElement>(null)
  const popupsRef  = useRef<HTMLIFrameElement>(null)

  /** Controla si el iframe de popups es visible */
  const [popupsVisible, setPopupsVisible] = useState(false)

  /** Altura dinámica del iframe de perfil (ajustada via RESIZE) */
  const [profileHeight, setProfileHeight] = useState<string>('100%')

  useEffect(() => {
    /**
     * Envía un postMessage al iframe de popups.
     * Replica la API `mfCustomerPopups` del proyecto Java de referencia
     * (script_user.js líneas 3336-3373).
     */
    function sendToPopups(message: object) {
      const el = popupsRef.current
      if (!el || !el.contentWindow) {
        console.warn('[TA-SHELL] popups iframe not ready')
        return
      }
      el.contentWindow.postMessage(message, MF_ORIGIN)
    }

    /**
     * Listener para mensajes del iframe de PERFIL.
     * Maneja: RESIZE, OPEN_POPUP, MODAL_OPEN, LOGOUT
     * Ref: script_user.js líneas 3192-3251
     */
    function handleProfileMessage(event: MessageEvent) {
      if (!event.data || !event.data.type) return

      const profileEl = profileRef.current
      if (!profileEl) return
      if (event.source !== profileEl.contentWindow) return
      if (event.origin !== MF_ORIGIN) {
        console.log('[TA-SHELL] BLOCKED profile message — origin mismatch:', event.origin)
        return
      }

      console.log('[TA-SHELL][PROFILE] type=' + event.data.type, event.data)

      switch (event.data.type) {
        case 'RESIZE':
          if (event.data.height) {
            setProfileHeight(event.data.height + 'px')
          }
          break

        case 'OPEN_POPUP':
          if (event.data.modal) {
            // Mostrar el iframe de popups y enviarle el modal a abrir
            setPopupsVisible(true)
            sendToPopups({
              source: 'ta-shell',
              type: 'OPEN_MODAL',
              payload: { modal: event.data.modal },
            })
          }
          break

        case 'MODAL_OPEN':
          // El iframe de perfil expandido a pantalla completa cuando tiene modal propio
          // (por ahora solo log — el layout fixed lo maneja el CSS del iframe de popups)
          console.log('[TA-SHELL][PROFILE] MODAL_OPEN:', event.data.open)
          break

        case 'LOGOUT':
          console.log('[TA-SHELL] LOGOUT recibido — redirigir al login')
          // En producción: window.location.href = '/logout'
          alert('Logout solicitado por el MF')
          break

        default:
          console.log('[TA-SHELL][PROFILE] unhandled type:', event.data.type)
      }
    }

    /**
     * Listener para mensajes del iframe de POPUPS.
     * Maneja: MODAL_OPEN (show/hide), POPUP_RESULT, LOGOUT
     * Ref: script_user.js líneas 3279-3324
     */
    function handlePopupsMessage(event: MessageEvent) {
      if (!event.data || !event.data.type) return

      const popupsEl = popupsRef.current
      if (!popupsEl) return
      if (event.source !== popupsEl.contentWindow) return
      if (event.origin !== MF_ORIGIN) {
        console.log('[TA-SHELL] BLOCKED popups message — origin mismatch:', event.origin)
        return
      }

      console.log('[TA-SHELL][POPUPS] type=' + event.data.type, event.data)

      switch (event.data.type) {
        case 'MODAL_OPEN':
          if (event.data.open === true) {
            setPopupsVisible(true)
          } else if (event.data.open === false) {
            setPopupsVisible(false)
          }
          break

        case 'POPUP_RESULT':
          console.log('[TA-SHELL][POPUPS] POPUP_RESULT:', event.data.payload)
          // Ocultar el iframe de popups
          setPopupsVisible(false)

          // Si el popup fue exitoso, notificar al iframe de perfil para que recargue
          if (event.data.payload && event.data.payload.success) {
            const profileEl = profileRef.current
            if (profileEl && profileEl.contentWindow) {
              profileEl.contentWindow.postMessage({ type: 'REFRESH_PROFILE' }, MF_ORIGIN)
            }
          }
          break

        case 'LOGOUT':
          console.log('[TA-SHELL] LOGOUT desde popups')
          alert('Logout solicitado por el MF (popups)')
          break

        default:
          console.log('[TA-SHELL][POPUPS] unhandled type:', event.data.type)
      }
    }

    /**
     * Un solo listener global que despacha al handler correcto según el source.
     * Esto evita el doble addEventListener del proyecto Java de referencia.
     */
    function handleMessage(event: MessageEvent) {
      handleProfileMessage(event)
      handlePopupsMessage(event)
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <Header />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />

        {/* Área principal — iframe de perfil */}
        <main style={{ flex: 1, overflow: 'auto', backgroundColor: '#f5f5f5', position: 'relative' }}>
          <iframe
            ref={profileRef}
            src={PROFILE_URL}
            style={{
              width: '100%',
              height: profileHeight,
              border: 'none',
              display: 'block',
            }}
            title='Mi Perfil — Te Apuesto'
          />

          {/*
           * Iframe de POPUPS — superpuesto, oculto por defecto.
           * Se muestra cuando el MF de perfil envía OPEN_POPUP o el propio
           * popup iframe envía MODAL_OPEN: true.
           * Ref: home_user.jsp líneas 213-215, script_user.js líneas 3299-3305
           */}
          <iframe
            ref={popupsRef}
            src={POPUPS_URL}
            title='Popups — Te Apuesto'
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              border: 'none',
              zIndex: 10000,
              display: popupsVisible ? 'block' : 'none',
            }}
          />
        </main>
      </div>
    </div>
  )
}
