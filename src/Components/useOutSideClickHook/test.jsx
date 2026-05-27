import {  useRef, useState } from "react";
import { useOutsideClick } from ".";


export function TestOutsideClick() {
  const [showContent, setShowContent] = useState(false);
  const ref = useRef();
  useOutsideClick(ref, () => setShowContent(false));
  return (
    <div>
      {showContent ? (
        <div ref={ref} style={{ border: "1px solid black", padding: "10px" }}>
          <h1>This is Random content</h1>
          <p>
            This is the content to show.Please Click outside of this area to
            hide it.
          </p>
        </div>
      ) : (
        <button onClick={() => setShowContent(true)}>show Content</button>
      )}
    </div>
  );
}
