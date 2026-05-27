import { useWindowResize } from ".";

export function TestWindowResize() {
  const windowSize = useWindowResize();
  return (
    <div>
      <h1>Window Size</h1>
      <p>Width: {windowSize.width}px</p>
      <p>Height: {windowSize.height}px</p>
    </div>
  );
}
