import { ScreenShare, Pause, Subtitles, Image, Maximize, LifeBuoy, Settings } from 'lucide-react';
import { type DropdownItemConfig } from '../components/optionsDropDown';

export const moreOptionsItems: DropdownItemConfig[] = [
	{
		id: 'screen-share',
		label: 'Screen share',
		icon: <ScreenShare size={18} />,
		type: 'item',
	},
	{
		id: 'pause-session',
		label: 'Pause Session',
		icon: <Pause size={18} />,
		type: 'item',
	},
	{
		id: 'closed-captions',
		label: 'Closed Captions',
		icon: <Subtitles size={18} />,
		type: 'item',
	},
	{
		id: 'sep-1',
		type: 'separator',
	},
	{
		id: 'virtual-bg',
		label: 'Virtual Background',
		icon: <Image size={18} />,
		type: 'item',
	},
	{
		id: 'fullscreen',
		label: 'Full screen',
		icon: <Maximize size={18} />,
		type: 'item',
	},
	{
		id: 'sep-1',
		type: 'separator',
	},
	{
		id: 'troubleshooting',
		label: 'Troubleshooting',
		icon: <LifeBuoy size={18} />,
		type: 'item',
	},
	{
		id: 'settings',
		label: 'Settings',
		icon: <Settings size={18} />,
		type: 'item',
	},
];
