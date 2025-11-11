import React, { useState } from "react";

export default function TextForm({ heading, mode }) {
  const [text, setText] = useState("");

  const handleUpClick = () => setText(text.toUpperCase());
  const handleLowClick = () => setText(text.toLowerCase());
  const handleClear = () => setText("");
  const handleCopy = () => navigator.clipboard.writeText(text);
  const handleExtraSpaces = () => setText(text.split(/[ ]+/).join(" "));
  const handleChange = (e) => setText(e.target.value);

  return (
    <>
      <div className="container" style={{ color: mode === "dark" ? "white" : "black" }}>
        <h2 className="my-3">{heading}</h2>
        <textarea
          className="form-control"
          value={text}
          onChange={handleChange}
          style={{
            backgroundColor: mode === "dark" ? "#13466e" : "white",
            color: mode === "dark" ? "white" : "black"
          }}
          rows="8"
        ></textarea>

        <button className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>Convert to Lowercase</button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleClear}>Clear Text</button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
      </div>

      <div className="container my-3" style={{ color: mode === "dark" ? "white" : "black" }}>
        <h3>Your text summary</h3>
        <p>{text.split(/\s+/).filter((word) => word.length !== 0).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").filter((word) => word.length !== 0).length} Minutes read</p>
        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>
    </>
  );
}
