export const metadata = {
  title: 'Asisten Bantuan - Helper App',
  description: 'Aplikasi bantuan untuk memudahkan aktivitas sehari-hari',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
