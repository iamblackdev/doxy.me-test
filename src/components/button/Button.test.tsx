import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Button } from './Button';
import './styles.css';

expect.extend(toHaveNoViolations);

describe('Button', () => {
	describe('Rendering', () => {
		it('renders a button element by default', () => {
			render(<Button>Click me</Button>);
			const button = screen.getByRole('button');
			expect(button).toBeInTheDocument();
			expect(button.tagName).toBe('BUTTON');
		});

		it('renders children correctly', () => {
			render(<Button>Test Button</Button>);
			expect(screen.getByText('Test Button')).toBeInTheDocument();
		});

		it('renders with icon', () => {
			const icon = <span data-testid="test-icon">Icon</span>;
			render(<Button icon={icon}>Button</Button>);
			expect(screen.getByTestId('test-icon')).toBeInTheDocument();
		});

		it("renders as a different element when 'as' prop is provided", () => {
			render(<Button as="a">Link Button</Button>);
			const element = screen.getByText('Link Button');
			expect(element.tagName).toBe('A');
		});
	});

	describe('Styling', () => {
		it('applies the root CSS class', () => {
			const { container } = render(<Button>Button</Button>);
			const button = container.querySelector('button');
			expect(button).toHaveClass('app-button');
		});

		it('applies active state class', () => {
			const { container } = render(<Button active>Button</Button>);
			const button = container.querySelector('button');
			expect(button).toHaveClass('active');
		});

		it('applies hasTooltip class when tooltip is provided', () => {
			const { container } = render(<Button tooltip="Help text">Button</Button>);
			const button = container.querySelector('button');
			expect(button).toHaveClass('hasTooltip');
		});
	});

	describe('Tooltip Accessibility', () => {
		it('renders tooltip when tooltip prop is provided', () => {
			render(<Button tooltip="Help text">Button</Button>);
			const tooltip = screen.getByRole('tooltip');
			expect(tooltip).toBeInTheDocument();
			expect(tooltip).toHaveTextContent('Help text');
		});

		it('does not render tooltip when tooltip prop is not provided', () => {
			render(<Button>Button</Button>);
			const tooltip = screen.queryByRole('tooltip');
			expect(tooltip).not.toBeInTheDocument();
		});

		it('connects tooltip to button via aria-describedby', () => {
			render(<Button tooltip="Help text">Button</Button>);
			const button = screen.getByRole('button');
			const tooltip = screen.getByRole('tooltip');

			const ariaDescribedBy = button.getAttribute('aria-describedby');
			const tooltipId = tooltip.getAttribute('id');

			expect(ariaDescribedBy).toBeTruthy();
			expect(tooltipId).toBeTruthy();
			expect(ariaDescribedBy).toBe(tooltipId);
		});

		it('generates unique tooltip IDs for multiple buttons', () => {
			const { container } = render(
				<>
					<Button tooltip="First tooltip">Button 1</Button>
					<Button tooltip="Second tooltip">Button 2</Button>
				</>,
			);

			const tooltips = container.querySelectorAll('[role="tooltip"]');
			expect(tooltips).toHaveLength(2);

			const id1 = tooltips[0]!.getAttribute('id');
			const id2 = tooltips[1]!.getAttribute('id');

			expect(id1).not.toBe(id2);
		});

		it('does not add aria-describedby when tooltip is not provided', () => {
			render(<Button>Button</Button>);
			const button = screen.getByRole('button');
			expect(button.getAttribute('aria-describedby')).toBeNull();
		});
	});

	describe('Event Handlers', () => {
		it('calls onClick when clicked', () => {
			let clicked = false;
			const handleClick = () => {
				clicked = true;
			};

			render(<Button onClick={handleClick}>Click me</Button>);
			const button = screen.getByRole('button');
			button.click();

			expect(clicked).toBe(true);
		});

		it('does not call onClick when not provided', () => {
			render(<Button>Click me</Button>);
			const button = screen.getByRole('button');
			expect(() => button.click()).not.toThrow();
		});
	});

	describe('Accessibility', () => {
		it('should have no accessibility violations', async () => {
			const { container } = render(<Button>Click me</Button>);
			const results = await axe(container);
			expect(results).toHaveNoViolations();
		});
	});
});
