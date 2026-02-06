import { type JSX } from 'react';

import './styles.css';
import { CallControlBar } from './components/callControlBar';
import { Button } from './components/button';

export const Shell = (): JSX.Element => {
	return (
		<>
			<CallControlBar />
		</>
	);
};
