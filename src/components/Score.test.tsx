import { render } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Score } from "./Score"
import { songs } from "../music"

// @vitest-environment jsdom

vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

describe("score rendering", () => {
  it.each(songs)("renders $title including dotted rhythms", song => {
    const { container, unmount } = render(<Score song={song} current={-1} />)
    expect(container.querySelectorAll("svg")).toHaveLength(song.measures.length / 2)
    unmount()
  })
})
