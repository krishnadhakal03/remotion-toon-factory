import {Composition} from 'remotion';
import {MemeAnimation} from './MemeAnimation';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="MemeRender"
                component={MemeAnimation}
                durationInFrames={300}
                fps={30}
                width={1080}
                height={1920}
            />
        </>
    );
};