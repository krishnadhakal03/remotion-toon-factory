import {
	AbsoluteFill,
	useCurrentFrame,
	staticFile,
	spring,
	interpolate,
	Sequence,
} from 'remotion';
import React from 'react';

// Scene 1: Messi Hattrick
const MessiScene: React.FC = () => {
	const frame = useCurrentFrame();
	const bounce = Math.sin(frame * 0.2) * 12;
	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div style={{ transform: `translateY(${bounce}px)` }}>
				<img
					src={staticFile('assets/characters/universal_body.png')}
					style={{
						height: 500,
					}}
				/>
				<img
					src={staticFile('assets/characters/messi_hattrick.png')}
					style={{
						position: 'absolute',
						top: -220,
						left: 20,
						height: 400,
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};

// Scene 2: Mbappé & Haaland Double
const DoubleTroubleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const jump = spring({
		frame: frame,
		fps: 30,
		config: {
			stiffness: 200,
			damping: 10,
		},
	});
	const translateY = interpolate(jump, [0, 1], [50, -50]);

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div style={{ transform: `translateY(${translateY}px)`, display: 'flex', alignItems: 'flex-end' }}>
				<img
					src={staticFile('assets/characters/universal_body.png')}
					style={{
						height: 500,
					}}
				/>
				<img
					src={staticFile('assets/characters/universal_body.png')}
					style={{
						height: 500,
					}}
				/>
			</div>
			<img
				src={staticFile('assets/characters/double_trouble.png')}
				style={{
					position: 'absolute',
					top: 320,
					height: 400,
					transform: `translateY(${translateY}px)`
				}}
			/>
		</AbsoluteFill>
	);
};

// Scene 3: Ronaldo Crying
const RonaldoScene: React.FC = () => {
	const frame = useCurrentFrame();
	const shake = Math.sin(frame * 0.6) * 6;
	const slideIn = interpolate(frame, [0, 15], [-1080, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', transform: `translateX(${slideIn}px)` }}>
			<div style={{ transform: `translateY(${shake}px)` }}>
				<img
					src={staticFile('assets/characters/universal_body.png')}
					style={{
						height: 500,
					}}
				/>
				<img
					src={staticFile('assets/characters/ronaldo_crying.png')}
					style={{
						position: 'absolute',
						top: -220,
						left: 20,
						height: 400,
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};


export const MemeAnimation: React.FC = () => {
	return (
		<AbsoluteFill style={{ backgroundColor: 'white' }}>
			<Sequence from={0} durationInFrames={101}>
				<MessiScene />
			</Sequence>
			<Sequence from={101} durationInFrames={90}>
				<DoubleTroubleScene />
			</Sequence>
			<Sequence from={191} durationInFrames={110}>
				<RonaldoScene />
			</Sequence>
		</AbsoluteFill>
	);
};