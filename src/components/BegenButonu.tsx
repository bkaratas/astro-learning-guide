import { useState } from 'react';

// Beğen butonu — tıklanınca sayı artar
export default function BegenButonu() {
	const [begeni, setBegeni] = useState(0);
	const [begenildi, setBegenildi] = useState(false);

	function tikla() {
		if (begenildi) {
			setBegeni(begeni - 1);
			setBegenildi(false);
		} else {
			setBegeni(begeni + 1);
			setBegenildi(true);
		}
	}

	return (
		<button
			onClick={tikla}
			style={{
				display: 'inline-flex',
				alignItems: 'center',
				gap: '0.5rem',
				padding: '0.6rem 1.2rem',
				border: begenildi ? '2px solid #6366f1' : '2px solid #e2e8f0',
				borderRadius: '99px',
				background: begenildi ? '#eef2ff' : '#ffffff',
				cursor: 'pointer',
				fontSize: '0.9rem',
				fontWeight: '500',
				color: begenildi ? '#6366f1' : '#64748b',
				transition: 'all 0.2s'
			}}
		>
			<span style={{ fontSize: '1.1rem' }}>
				{begenildi ? '❤️' : '🤍'}
			</span>
			<span>Beğen</span>
			{begeni > 0 && (
				<span style={{
					background: begenildi ? '#6366f1' : '#e2e8f0',
					color: begenildi ? '#ffffff' : '#64748b',
					padding: '0.1rem 0.5rem',
					borderRadius: '99px',
					fontSize: '0.75rem',
					fontWeight: '600'
				}}>
					{begeni}
				</span>
			)}
		</button>
	);
}
