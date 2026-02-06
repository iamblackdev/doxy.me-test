import { type JSX, useState, useRef, useEffect } from 'react';
import './styles.css';
import { Button } from '../button';
import { motion, Variants } from 'framer-motion';
import { Dots, MeetingCameraAnimated, MicrophoneAnimated, PhoneIcon } from '../../icons';
import { MoreOptionsDropdown } from '../optionsDropDown';
import AppsIcon from '../../icons/AppsIcon';
import { CameraPreview } from '../cameraPreview';
import { moreOptionsItems } from '../../utils/data';

const containerVariants: Variants = {
	hidden: { opacity: 0, y: 150 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.8,
			staggerChildren: 0.08,
			delayChildren: 0.5,
		},
	},
};
const itemVariants: Variants = {
	hidden: { y: 30, opacity: 0 },
	visible: {
		y: 0,
		opacity: 1,
		transition: {
			duration: 0.9,
			type: 'spring',
			bounce: 0.4,
		},
	},
};

export const CallControlBar = (): JSX.Element => {
	const [isCameraOn, setIsCameraOn] = useState<boolean>(false);
	const [isMicOn, setIsMicOn] = useState<boolean>(false);
	const [isPhoneHovered, setIsPhoneHovered] = useState<boolean>(false);
	const [overflow, setOverflow] = useState('hidden');
	const timeoutRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	return (
		<>
			<motion.div
				style={{ overflow }}
				onAnimationComplete={() => {
					timeoutRef.current = window.setTimeout(() => setOverflow('visible'), 300);
				}}
				className="control-bar-wrapper"
				initial="hidden"
				animate="visible"
				variants={containerVariants}
			>
				<Button
					as={motion.button}
					icon={<MeetingCameraAnimated isOff={!isCameraOn} />}
					active={isCameraOn}
					onClick={() => setIsCameraOn(!isCameraOn)}
					tooltip={isCameraOn ? 'Turn Camera Off' : 'Turn Camera On'}
					variants={itemVariants}
				/>
				<Button
					as={motion.button}
					variants={itemVariants}
					icon={<MicrophoneAnimated isOff={!isMicOn} />}
					active={isMicOn}
					onClick={() => setIsMicOn(!isMicOn)}
					tooltip={isMicOn ? 'Turn Microphone Off' : 'Turn Microphone On'}
				/>
				<Button as={motion.button} variants={itemVariants} icon={<AppsIcon />} tooltip="Apps" />

				<MoreOptionsDropdown
					trigger={
						<motion.div variants={itemVariants}>
							<Button icon={<Dots />} tooltip="More" />
						</motion.div>
					}
					items={moreOptionsItems}
				/>

				<Button
					className="btn-critical"
					as={motion.button}
					variants={itemVariants}
					whileTap={{
						scale: 0.85,
						transition: {
							duration: 0.4,
							ease: 'easeInOut',
						},
					}}
					whileHover={{
						scale: 1.05,
						transition: {
							duration: 0.2,
						},
					}}
					onMouseEnter={() => setIsPhoneHovered(true)}
					onMouseLeave={() => setIsPhoneHovered(false)}
					color="critical"
					icon={
						<motion.div
							style={{ display: 'inline-flex' }}
							animate={
								isPhoneHovered
									? {
											rotate: [0, -15, 15, -15, 15, -10, 10, 0],
											transition: {
												duration: 0.5,
												repeat: Infinity,
												repeatDelay: 0.1,
											},
										}
									: { rotate: 0 }
							}
						>
							<PhoneIcon />
						</motion.div>
					}
					tooltip="End Call"
				/>
			</motion.div>
			<CameraPreview isCameraOn={isCameraOn} />
		</>
	);
};
