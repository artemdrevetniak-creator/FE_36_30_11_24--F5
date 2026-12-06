import './App.css';
import Header from './components/layout/header/Header';
import { Button } from './components/ui/Button';
import { MemberCard } from './components/ui/MemberCard';
import { UserCard } from './components/ui/UserCard';

function App() {
	return (
		<>
			<Header></Header>
			<main>
				{/* <UserCard name='Alex' role='Frontend Developer' />
        <UserCard role='UI/UX Designer' />
        <UserCard name='Ignat' role='Backend Developer' /> */}
				<MemberCard>
					<h2>Alex</h2>
					<p>Frontend Developer</p>
					<Button variant='primary' size='sm'>
						Click me
					</Button>
				</MemberCard>
				<MemberCard>
					<h2>Alex</h2>
					<p>Frontend Developer</p>
					<Button variant='secondary' size='md'>
						Click me
					</Button>
				</MemberCard>
				<MemberCard>
					<h2>Alex</h2>
					<p>Frontend Developer</p>
					<Button variant='danger' size='lg' className='bg-green-600'>
						Click me
					</Button>
				</MemberCard>
			</main>
		</>
	);
}

export default App;
