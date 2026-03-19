import "./list_item.css";

function ListItem({ color, colorTxt, innerTxt }) {
  return (
    <li style={{ backgroundColor: color, color: colorTxt }}>{innerTxt}</li>
  );
}

export default ListItem;
