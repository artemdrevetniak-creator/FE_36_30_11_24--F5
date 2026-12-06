import { ReactNode } from 'react'

type MemberCardType = {
	children: ReactNode
}

export const MemberCard = ({children}: MemberCardType) => {
	return (
		<article>
			{children}
		</article>
	)
}