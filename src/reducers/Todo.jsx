import { useState } from "react";
import { ACTIONS } from "../App";

export default function Todo({ todo, dispatch }) {
  const [text, setText] = useState(todo.name);
  const input = document.getElementById(todo.id);

  return (
    <div>
      <input
        type="checkbox"
        disabled={todo.edit}
        defaultChecked={todo.complete}
        onClick={() =>
          dispatch({
            type: ACTIONS.TOGGLE_TODO,
            payload: { id: todo.id },
          })
        }
      ></input>
      <span
        hidden={todo.edit}
      >
        {todo.name}
      </span>
      <input
        id={todo.id}
        hidden={!todo.edit}
        type="text"
        defaultValue={todo.name}
        onChange={(e) => setText(e.value)}
      />
      <button

        hidden={!todo.edit}
        onClick={() =>
          dispatch({
            type: ACTIONS.SAVE_TODO,
            payload: { id: todo.id, name: input.value },
          })
        }
      >
        Save
      </button>
      <button
        hidden={todo.edit || todo.complete}
        onClick={() =>
          dispatch({
            type: ACTIONS.EDIT_TODO,
            payload: { id: todo.id },
          })
        }
      >
        Edit
      </button>
      <button hidden={!todo.complete}
        onClick={() =>
          dispatch({
            type: ACTIONS.DELETE_TODO,
            payload: { id: todo.id },
          })
        }
      >
        Delete
      </button>
    </div>
  );
}