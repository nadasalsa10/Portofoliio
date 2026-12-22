import { BestsellerBooks } from '../shaders/bestseller-books/BestsellerBooks';
import '../shaders/threeui.css';

export function Scene() {
  return (
    <div className="shader-frame">
      <BestsellerBooks />
    </div>
  );
}
