import { render, screen } from "@testing-library/react"

import Async from "./Async.js";

describe("Async component", () => {
  test("if posts render correctly", async () => {
    window.fetch = jest.fn()
    window.fetch.mockResolvedValueOnce({
      json: async () => [{id: 1, title: "First Post"},{id: 2, title: "Second Post"}]
    })
    render(<Async />)
    const listItems = await screen.findAllByRole("listitem")
    expect(listItems).not.toHaveLength(0)
  })
})