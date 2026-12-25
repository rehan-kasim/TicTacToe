import { useState } from 'react';

function Lobby(props) {
  const status = props.status;
  const error = props.error;
  const roomCode = props.roomCode;
  const onCreate = props.onCreate;
  const onJoin = props.onJoin;
  const onLeave = props.onLeave;

  const [code, setCode] = useState("");

  if (status === "connected") {
    return null;
  }

  if (status === "connecting") {
    return (
      <p className="text-center font-bold">Connecting</p>
    )
  }

  if (status === "waiting") {
    return (
      <div className="rounded-xl bg-(--card) p-4 text-center">
        <p className="text-sm font-medium text-(--muted)">
          Share this Code To Your Friend If You Have One :|
        </p>
        <p className="my-2 text-4xl font-extrabold tracking-widset">
          {roomCode}
        </p>
        <p className="text-sm font-medium text-(--muted)">
          Waiting For Them..
        </p>
        <button className="mt-2 text-sm font-bold text-(--o)"
          onClick={onLeave}
        >
          Cancel
        </button>
      </div>
    )
  }
  if (status === "left") {
    return (
      <div className="rounded-xl bg-(--card) p-4 text-center">
        <p className="font-bold">
          Your Friend Left The Game (Lonely You)
        </p>
        <button onClick={onLeave}
          className="mt-2 text-sm font-bold text-(--o)">
          Back To Lobby
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-(--card) p-4">
      <button onClick={onCreate}
        className="rounded-lg bg-(--ink) px-4 py-2.5 font-bold text-(--paper)"
      >
        Create Room
      </button>

      <div className="flex gap-2">
        <input
          value={code}
          onChange={(event) => {
            setCode(event.target.value.replace(/\D/g,""))
          }}
          maxLength={4}
          inputMode="numeric"
          placeholder="0000"
          className="min-w-0 flex-1 rounded-lg border-2 border-(--ink) bg-transparent px-3 py-2 text-center font-bold tracking-widset outline-none"
        ></input>

        <button
          onClick={() => onJoin(code)}
          disabled={code.length < 4}
          className="rounded-lg border-2 border-(--ink) px-4 py-2 font-bold disabled:opacity-40"
        >
          Join
        </button>
      </div>

      {error !== "" && (
        <p className="text-center text-sm font-bold text-(--o)">{error}</p>
      )}
    </div>
  )
}

export default Lobby;