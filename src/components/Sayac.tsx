import { useState } from 'react';

// Bu bir React component'i — useState kullanabilir, interaktif olabilir
export default function Sayac() {
	const [sayi, setSayi] = useState(0);

	return (
		<div style={{
			display: 'flex',
			alignItems: 'center',
			gap: '0.75rem',
			padding: '1rem',
			background: '#f8fafc',
			border: '1px solid #e2e8f0',
			borderRadius: '8px',
			width: 'fit-content'
		}}>
			<button
				onClick={() => setSayi(sayi - 1)}
				style={{
					padding: '0.4rem 0.8rem',
					border: '1px solid #e2e8f0',
					borderRadius: '6px',
					background: '#ffffff',
					cursor: 'pointer',
					fontSize: '1rem'
				}}
			>
				−
			</button>

			<span style={{
				fontSize: '1.5rem',
				fontWeight: '700',
				color: '#6366f1',
				minWidth: '3rem',
				textAlign: 'center'
			}}>
				{sayi}
			</span>

			<button
				onClick={() => setSayi(sayi + 1)}
				style={{
					padding: '0.4rem 0.8rem',
					border: '1px solid #e2e8f0',
					borderRadius: '6px',
					background: '#ffffff',
					cursor: 'pointer',
					fontSize: '1rem'
				}}
			>
				+
			</button>
		</div>
	);
}
