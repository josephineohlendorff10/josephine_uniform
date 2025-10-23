import { UniformContext } from '@uniformdev/canvas-next-rsc';
import { UniformClientContext } from './uniform/clientContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <UniformContext clientContextComponent={UniformClientContext}>
          {children}
        </UniformContext>
      </body>
    </html>
  )
}

