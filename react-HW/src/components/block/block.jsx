import "./block.css";

function Block({ color, onClick, colorTxt, innerTxt, border }) {
  return (
    <div className="block" style={{ backgroundColor: color, color: colorTxt, border: border }} onClick={onClick}>{innerTxt}</div>
  );
}

export default Block;