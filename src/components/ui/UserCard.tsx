import { Button } from './Button';

type UserCardType = {
	name?: string;
	role: string;
};

export const UserCard = ({ name = 'Maria', role }: UserCardType) => {
	return (
		<article className='p-4 border border-gray-300 rounded-xl'>
			<h2>{name}</h2>
			<p>{role}</p>
			<Button>Click me</Button>
		</article>
	);
};
