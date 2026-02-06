import { type JSX } from 'react';
import './styles.css';
import { CallControlBar } from './components/callControlBar';

export const Shell = (): JSX.Element => {
	return (
		<>
			<CallControlBar />
		</>
	);
};
