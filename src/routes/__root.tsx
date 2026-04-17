import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'MaiksLabs — Mods para SA-MP' },
      { name: 'description', content: 'Mods de calidad para GTA San Andreas Multiplayer (SA-MP) hechos por Maiks.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#080810]">
        <main>{children}</main>
        <Scripts />
      </body>
    </html>
  )
}
