import { ReactNode } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { motion, Variants } from 'framer-motion';
import './styles.css';

export type DropdownItemConfig = {
	id: string;
	label?: string;
	icon?: ReactNode;
	type?: 'item' | 'separator';
};

type MoreOptionsDropdownProps = {
	trigger: ReactNode;
	items: DropdownItemConfig[];
	side?: 'top' | 'bottom' | 'left' | 'right';
	sideOffset?: number;
};

const dropdownItemVariants: Variants = {
	hidden: {
		opacity: 0,
		y: 8,
	},
	visible: (index: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.2,
			ease: 'easeOut',
			delay: index * 0.05,
		},
	}),
};

export const MoreOptionsDropdown = ({ trigger, items, side = 'top', sideOffset = 8 }: MoreOptionsDropdownProps) => {
	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>

			<DropdownMenu.Portal>
				<DropdownMenu.Content asChild side={side} sideOffset={sideOffset} className="rdx-dropdown-content">
					<motion.div initial="hidden" animate="visible">
						{items.map((item, index) => {
							if (item.type === 'separator') {
								return (
									<motion.div key={item.id} custom={index} variants={dropdownItemVariants} initial="hidden" animate="visible">
										<DropdownMenu.Separator className="rdx-dropdown-separator" />
									</motion.div>
								);
							}

							return (
								<DropdownMenu.Item key={item.id} asChild className="rdx-dropdown-item">
									<motion.div custom={index} variants={dropdownItemVariants} initial="hidden" animate="visible">
										<div className="rdx-dropdown-option-row">
											{item.icon}
											<span>{item.label}</span>
										</div>
									</motion.div>
								</DropdownMenu.Item>
							);
						})}
					</motion.div>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	);
};
