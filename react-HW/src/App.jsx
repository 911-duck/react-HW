import './App.css'
import ListItem from './components/list_item/list_item'
import Block from './components/block/block'
import IMG from './components/img_block/IMG'
import { useState } from 'react'

function App() {
  let [url, setUrl] = useState("https://tse2.mm.bing.net/th/id/OIP.9GTNLu5wyo78ed8DkZ7EuQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3")
  let [innerTxt1, setTxt1] = useState("№1")
  let [innerTxt2, setTxt2] = useState("№2")

  const changeUrl = () => {
    setUrl(prompt("new picture"))
  }

  const deleteTxt1 = () => {
    setTxt1("")
  }

  const deleteTxt2 = () => {
    setTxt2("")
  }

  return (
    <>
      <ul className="list_block">
        <ListItem 
          color={"salmon"}
          colorTxt={"black"}
          innerTxt={"№1"} 
        />
        <ListItem 
          color={"green"}
          colorTxt={"white"}
          innerTxt={"№1"} 
        />
        <ListItem 
          color={"white"}
          colorTxt={"orange"}
          innerTxt={"№1"} 
        />
      </ul>

      <div className="blocks_block">
        <section className="right">
        <Block
          color={"black"}
          colorTxt={"orange"}
          border={"2px solid orange"}
          innerTxt={innerTxt1}
          onClick={deleteTxt1}
        />
        </section>
        <section className="center">
        <IMG
          color={"black"}
          colorTxt={"orange"}
          border={"10px solid orange"}
          onClick={changeUrl}
          url={url}
        />
        </section>
        <section className="left">
        <Block
          color={"green"}
          colorTxt={"black"}
          border={"2px solid black"}
          innerTxt={innerTxt2}
          onClick={deleteTxt2}
        />
        </section>
      </div>
    </>
  )
}

export default App
