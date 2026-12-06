import { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type ButtonType = {
	children: ReactNode;
	variant?: 'primary' | 'secondary' | 'danger';
	size?: 'sm' | 'md' | 'lg';
	className?: string;
};

export const Button = ({
	children,
	variant = 'primary',
	size = 'md',
	className,
}: ButtonType) => {
	const variants = {
		primary: 'bg-blue-600 text-white hover:bg-blue-700',
		secondary: 'bg-gray-200 text-black hover:bg-gray-300',
		danger: 'bg-red-600 text-white hover:bg-red-700',
	};

	const sizes = {
		sm: 'py-1.5 px-3 text-xs rounded-sm',
		md: 'py-2.5 px-5 text-sm rounded-md',
		lg: 'py-2.5 px-7 text-base rounded-lg',
	};

	return (
		<button
			className={cn('font-bold', variants[variant], sizes[size], className)}
		>
			{children}
		</button>
	);
};
