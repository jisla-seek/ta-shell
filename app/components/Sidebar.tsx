/**
 * Sidebar — Te Apuesto
 *
 * Tokens del Figma (paleta.html):
 *   · width:       261px
 *   · bg:          white
 *   · box-shadow:  0px 8px 8px black
 *   · item activo ("Mi perfil"): color #FF6700
 *   · item normal:               color #717171
 *   · font:        Inter 400, 12px
 */

type SidebarItem = {
  label: string
  active?: boolean
  icon: string
}

const items: SidebarItem[] = [
  { label: 'Notificaciones', icon: '🔔' },
  { label: 'Mi perfil',      icon: '👤', active: true },
  { label: 'Mis Bonos',      icon: '🎁' },
  { label: 'Mis Movimientos',icon: '↕️' },
  { label: 'Mis Jugadas',    icon: '🎮' },
  { label: 'Promociones',    icon: '🏷️' },
  { label: 'Autocontrol',    icon: '🛡️' },
  { label: 'Centro de Ayuda',icon: '❓' },
  { label: 'Blog Te Apuesto',icon: '📰' },
  { label: 'Loterias',       icon: '🎰' },
]

export function Sidebar() {
  return (
    <aside
      style={{
        width: 261,
        minHeight: '100%',
        backgroundColor: 'white',
        boxShadow: '0px 8px 8px rgba(0,0,0,0.25)',
        borderRight: '1px solid #E8E8E8',
        flexShrink: 0,
        paddingTop: 24,
        paddingBottom: 24,
      }}
    >
      {items.map(({ label, active, icon }) => (
        <div
          key={label}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '14px 28px',
            cursor: 'pointer',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Ícono placeholder — en el Figma son SVGs; aquí usamos emoji como stand-in */}
            <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>
              {icon}
            </span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 400,
                color: active ? '#FF6700' : '#717171',
              }}
            >
              {label}
            </span>
          </div>
          {/* Chevron — 4×7px del Figma, rotado 180° */}
          <span
            style={{
              color: '#717171',
              fontSize: 10,
              transform: 'rotate(180deg)',
              display: 'inline-block',
            }}
          >
            ‹
          </span>
        </div>
      ))}
    </aside>
  )
}
