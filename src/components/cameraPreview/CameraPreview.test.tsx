import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { CameraPreview } from './cameraPreview';

describe('CameraPreview', () => {
	it('renders camera preview when camera is on', () => {
		render(<CameraPreview isCameraOn={true} />);

		const cameraFrame = screen.getByText('You');
		expect(cameraFrame).toBeInTheDocument();
	});

	it('does not render camera preview when camera is off', () => {
		render(<CameraPreview isCameraOn={false} />);

		const cameraFrame = screen.queryByText('You');
		expect(cameraFrame).not.toBeInTheDocument();
	});
});
