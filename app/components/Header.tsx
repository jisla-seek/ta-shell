/**
 * Header — Te Apuesto
 *
 * Tokens del Figma (paleta.html):
 *   · bg:         #FF6700
 *   · height:     90px
 *   · font:       Inter 700, 14px, color white
 *   · btn Regístrate: border 1.5px white, transparent bg, text white
 *   · btn Iniciar:    bg white, text #FF6700
 *   · subrayado deportes: 2px white, border-radius 1px
 */
export function Header() {
  const navItems = [
    { label: 'Deportes',       active: true  },
    { label: 'En vivo',        active: false },
    { label: 'Casino',         active: false },
    { label: 'Casino en Vivo', active: false },
    { label: 'Virtuales',      active: false },
    { label: 'Blog',           active: false },
  ]

  return (
    <header
      style={{
        width: '100%',
        height: 90,
        backgroundColor: '#FF6700',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: 32,
        flexShrink: 0,
      }}
    >
      {/* Logo placeholder — 171×43 del Figma */}
      <div
        style={{
          width: 171,
          height: 43,
          backgroundColor: 'rgba(255,255,255,0.25)',
          borderRadius: 6,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        TeApuesto
      </div>

      {/* Nav items */}
      <nav style={{ display: 'flex', gap: 32, flex: 1, alignItems: 'flex-end', height: '100%' }}>
        {navItems.map(({ label, active }) => (
          <div
            key={label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              height: '100%',
              paddingBottom: 12,
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <span
              style={{
                color: 'white',
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </span>
            {/* Indicador activo — 80px white, border-radius 1px, bottom */}
            {active && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  width: 80,
                  height: 2,
                  backgroundColor: 'white',
                  borderRadius: 1,
                }}
              />
            )}
          </div>
        ))}
      </nav>

      {/* Botones auth */}
      <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
        {/* Regístrate — borde blanco, transparent */}
        <button
          style={{
            width: 108,
            height: 33,
            backgroundColor: 'transparent',
            border: '1.5px solid white',
            borderRadius: 10,
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Regístrate
        </button>

        {/* Iniciar Sesión — blanco con texto naranja */}
        <button
          style={{
            width: 108,
            height: 33,
            backgroundColor: 'white',
            border: 'none',
            borderRadius: 10,
            color: '#FF6700',
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Iniciar Sesión
        </button>
      </div>
    </header>
  )
}
