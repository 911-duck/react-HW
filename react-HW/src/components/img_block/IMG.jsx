import "./IMG.css";

function IMG({ color, colorTxt, url, border, onClick }) {
  return (
      <div className="img" style={{ backgroundImage: `url("${url}")`, backgroundColor: color, color: colorTxt, border: border }} onClick={onClick}></div>
  );
}

export default IMG;
