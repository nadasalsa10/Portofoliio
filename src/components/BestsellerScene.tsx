import { BestsellerBooks } from '../shaders/bestseller-books/BestsellerBooks';
import '../shaders/threeui.css';

interface SceneProps {
  background?: 'dark' | 'light';
}

export function Scene({ background = 'light' }: SceneProps) {
  return (
    <div className="shader-frame">
      <BestsellerBooks background={background} />
    </div>
  );
}
