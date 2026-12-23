import type { PointerEvent } from "react"

function moveStick(event: PointerEvent<HTMLButtonElement>) {
  const button = event.currentTarget
  const rect = button.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  button.style.setProperty("--angle", (x - 0.35) * 36 + "deg")
}

export function Arcade({ onPlay }: { onPlay: () => void }) {
  return (
    <button
      className="arcade"
      onClick={onPlay}
      onPointerMove={moveStick}
      onPointerLeave={(event) =>
        event.currentTarget.style.removeProperty("--angle")
      }
      aria-haspopup="dialog"
      aria-label="Play a game"
    >
      <img
        src="/arcade.svg"
        width="550"
        height="450"
        draggable="false"
        alt=""
      />
      <img
        className="stick"
        src="/stick.svg"
        width="550"
        height="450"
        draggable="false"
        alt=""
      />
      <span className="scribble">
        Play a game
        <svg
          viewBox="0 0 96 66"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.4"
          aria-hidden="true"
        >
          <path d="M90 5C82 48 55 56 9 33M20 49 7 32l20-4" />
        </svg>
      </span>
    </button>
  )
}
