import { AnimatePresence, motion } from 'framer-motion';
import './styles.css';

interface CameraPreviewProps {
	isCameraOn: boolean;
}

export const CameraPreview = ({ isCameraOn }: CameraPreviewProps) => {
	return (
		<AnimatePresence>
			{isCameraOn && (
				<motion.div
					className="camera-frame"
					initial={{ scale: 0, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 0, opacity: 0 }}
					transition={{
						type: 'spring',
						damping: 15,
						stiffness: 200,
					}}
				>
					<div className="camera-label">
						<span>You</span>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
