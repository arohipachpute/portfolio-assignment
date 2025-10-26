import './globals.css';

export const metadata = {
  title: 'Portfolio Assignment',
  description: 'Interactive portfolio with About Me and Gallery sections',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}