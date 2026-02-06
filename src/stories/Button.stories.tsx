import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from "@storybook/test";
import { useState } from 'react';
import { Button } from '../components/button';
import { MeetingCameraAnimated } from '../icons';
import { MicrophoneAnimated } from '../icons';
import { PhoneIcon } from '../icons';
import AppsIcon from '../icons/AppsIcon';
import './styles.css';

/**
 * The Button component provides a consistent interactive element for user actions.
 */
const meta = {
	title: 'Components/Button',
	component: Button,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A flexible button component. Use this component for all interactive actions to ensure consistent presentation, accessibility, and state management support.',
			},
			subtitle: 'Interactive button with icons, tooltips, and state management',
		},
	},
	tags: ['autodocs'],
	argTypes: {
		as: {
			description: "The element type to render as. Defaults to 'button' but can be customized for semantic HTML.",
			control: 'text',
			table: {
				type: { summary: 'ElementType' },
				defaultValue: { summary: 'button' },
			},
		},
		children: {
			description: 'Optional text or content to display inside the button.',
			control: 'text',
			table: {
				type: { summary: 'ReactNode' },
				defaultValue: { summary: 'undefined' },
			},
		},
		active: {
			description: 'Whether the button is in an active/selected state. Useful for toggle buttons.',
			control: 'boolean',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
			},
		},
		tooltip: {
			description: 'Tooltip text to display on hover. Also sets the aria-label for accessibility.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: 'undefined' },
			},
		},
		className: {
			description: 'Optional custom CSS class names applied to the root element. Use this to extend or override default styles.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: 'undefined' },
			},
		},
		icon: {
			description: 'Icon element to display in the button. Import from the icons directory.',
			control: false,
			table: {
				type: { summary: 'ReactNode' },
				defaultValue: { summary: 'undefined' },
			},
		},
		onClick: {
			description: 'Click handler function called when the button is clicked.',
			control: false,
			table: {
				type: { summary: '() => void' },
				defaultValue: { summary: 'undefined' },
			},
		},
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default button story demonstrates the basic usage with an icon.
 * This is the simplest way to use the Button component.
 */
export const Default: Story = {
	args: {
		icon: <MeetingCameraAnimated />,
	},
	parameters: {
		docs: {
			description: {
				story: 'Basic button usage with an icon and default styling. The button uses the primary color variant by default.',
			},
		},
	},
};

const ToggleActiveButton = () => {
	const [isActive, setIsActive] = useState(false);

	return <Button icon={<MeetingCameraAnimated />} onClick={() => setIsActive(!isActive)} />;
};

/**
 * Demonstrates the active state toggle functionality.
 * Useful for buttons that represent on/off states like camera, microphone, etc.
 */
export const ToggleActive: Story = {
	render: () => <ToggleActiveButton />,
	parameters: {
		docs: {
			description: {
				story:
					'Interactive example showing the **active** prop in action. Click the button to toggle between active and inactive states. The active state provides visual feedback to users about the current state.',
			},
		},
	},
};

/**
 * Shows buttons with tooltips for enhanced accessibility and user guidance.
 * Tooltips appear on hover and also set the aria-label for screen readers.
 */
export const WithTooltips: Story = {
	render: () => (
		<div className="sb-group-row">
			<Button icon={<MicrophoneAnimated />} tooltip="Mute microphone" />
			<Button icon={<MeetingCameraAnimated />} tooltip="Turn off camera" />
			<Button icon={<AppsIcon />} tooltip="Open chat" />
			<Button color="critical" icon={<PhoneIcon />} tooltip="End call" />
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Buttons with **tooltip** text that appears on hover. Tooltips improve accessibility by providing context for icon-only buttons and automatically set the aria-label attribute.',
			},
		},
	},
};
