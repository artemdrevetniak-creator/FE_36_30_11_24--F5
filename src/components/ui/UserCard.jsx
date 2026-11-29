import { Button } from './Button'

export const UserCard = ({name = 'Maria', role}) => {
	return (
		<article>
			<h2>{name}</h2>
			<p>{role}</p>
			<Button>Click me</Button>
		</article>
	)
}