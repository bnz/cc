import { Fragment, useState, useEffect, ErrorInfo, PropsWithChildren } from 'react'

export function ErrorBoundary({ children }: PropsWithChildren) {
	const [hasError,
		// setHasError
	] = useState(false)

	// function getDerivedStateFromError() {
	// 	setHasError(true)
	// }

	function componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error('Error caught:', error)
		console.error('Component stack:', errorInfo.componentStack)
	}

	useEffect(function () {
		if (hasError) {
			componentDidCatch(new Error('An error occurred'), { componentStack: '' })
		}
	}, [hasError])


	// function handleError() {
	// 	getDerivedStateFromError()
	// }

	return (
		<Fragment>
			{hasError ? (
				<h1>Something went wrong.</h1>
			) : (
				children
			)}
		</Fragment>
	)
}
