import { Logo } from './Logo';
import { Menu } from './Menu';

function Header() {
	return (
		<header>
			<div>
				<Logo />
				<Menu />
				<button>CTA</button>
			</div>
		</header>
	);
}

export default Header;
