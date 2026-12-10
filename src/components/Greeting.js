import { useState } from "react"

import Output from "./Output.js"

const Greeting = () => {
  const [changed, setChanged] = useState(false)

  const changeTextHandler = () => {
    setChanged((prevState) => !prevState)
  }
  return (
    <>
      <h2>Hello, World</h2>
      <Output>It's {changed ? "good" : "bad"} to see you</Output>
      <button onClick={changeTextHandler}>Click me</button>
    </>
  )
}
export default Greeting