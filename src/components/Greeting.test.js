import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Greeting from "./Greeting.js"

describe("Greeting Component Tests", () => {
  test("if hello world text shows", () => {
    render(<Greeting />)
    const text = screen.getByText(/Hello, World/i)
    expect(text).toBeInTheDocument()
  })
  test("if 'bad' is rendered before button click", () => {
    render(<Greeting />)
    const text = screen.getByText(/bad/i)
    expect(text).toBeInTheDocument()
  })
  test("if button click changes text to 'good'", () => {
    render(<Greeting />)
    const buttonElement = screen.getByRole("button")
    userEvent.click(buttonElement)
    const expectedText = screen.getByText(/good/i)
    expect(expectedText).toBeInTheDocument()
    const unexpectedText = screen.queryByText(/bad/i)
    expect(unexpectedText).toBeNull
  })
})