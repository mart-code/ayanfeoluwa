// Default core packages
import { Html, Head, Main, NextScript } from 'next/document'

/**
 * Load custom scripts in <Head>
 * 
 * @returns <Html>
 */
export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
				<link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
				<link rel="manifest" href="/favicon/site.webmanifest" />
				<link rel="mask-icon" href="/favicon/safari-pinned-tab.svg" color="#5bbad5" />
				<meta name="msapplication-TileColor" content="#da532c" />
				
				{/* Primary Meta Tags */}
				<title>Martcode - Web Development & Business Solutions</title>
				<meta name="title" content="Martcode - Web Development & Business Solutions" />
				<meta name="description" content="Professional web development services and business solutions. Specializing in creating modern, responsive, and high-performance websites and applications." />
				<meta name="keywords" content="web development, business solutions, frontend development, React, Next.js, JavaScript, portfolio" />
				<meta name="author" content="Martcode" />
				<meta name="robots" content="index, follow" />
				<meta name="theme-color" content="#ffffff" />

				{/* Open Graph / Facebook */}
				<meta property="og:type" content="website" />
				<meta property="og:url" content="https://martcode.dev/" />
				<meta property="og:title" content="Martcode - Web Development & Business Solutions" />
				<meta property="og:description" content="Professional web development services and business solutions. Specializing in creating modern, responsive, and high-performance websites and applications." />
				<meta property="og:image" content="/img/og-image.jpg" />

				{/* Twitter */}
				<meta property="twitter:card" content="summary_large_image" />
				<meta property="twitter:url" content="https://martcode.dev/" />
				<meta property="twitter:title" content="Martcode - Web Development & Business Solutions" />
				<meta property="twitter:description" content="Professional web development services and business solutions. Specializing in creating modern, responsive, and high-performance websites and applications." />
				<meta property="twitter:image" content="/img/og-image.jpg" />

				{/* Canonical URL */}
				<link rel="canonical" href="https://martcode.dev/" />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}