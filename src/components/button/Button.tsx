import type { ElementType, ReactNode } from 'react';
import { useId } from 'react';
import clsx from 'classnames';
import './styles.css';

export interface ButtonProps {
	as?: ElementType;
	children?: ReactNode;
	active?: boolean;
	icon?: ReactNode;
	tooltip?: string;
	className?: string;
	onClick?: () => void;
	[key: string]: any;
}

export const Button = ({ as, children, icon, className, active = false, tooltip, onClick, ...rest }: ButtonProps) => {
	const Component = as || 'button';
	const tooltipId = useId();

	const rootClassNames = clsx('app-button', { active, hasTooltip: tooltip }, className);

	return (
		<Component className={rootClassNames} onClick={onClick} {...(tooltip && { 'aria-describedby': tooltipId })} {...rest}>
			{icon}
			{children}
			{tooltip && (
				<span id={tooltipId} className="tooltip" role="tooltip">
					{tooltip}
				</span>
			)}
		</Component>
	);
};
