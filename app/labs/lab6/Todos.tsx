"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let ignore = false;
    client
      .findAllTodos()
      .then((list) => {
        if (!ignore) setTodos(list);
      })
      .catch(() => {
        if (!ignore) setError("Could not load the todos.");
      });
    return () => {
      ignore = true;
    };
  }, []);
  const run = async (action: () => Promise<void>) => {
    setError(null);
    try {
      await action();
    } catch {
      setError("The server didn't accept that request.");
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () =>
    run(async () => setTodos(await client.findCompletedTodos()));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo(title);
      setTodos([...todos, todo]);
    });
  const toggle = (todo: client.Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === saved._id ? saved : t)));
    });
  const remove = (todoId: string) =>
    run(async () => {
      await client.deleteTodo(todoId);
      setTodos(todos.filter((t) => t._id !== todoId));
    });
  return (
    <div id="wd-lab6-todos" className="mb-6">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" id="wd-lab6-find-all" onClick={findAll} className="rounded bg-neutral-200 px-3 py-1.5">
          Find all
        </button>
        <button type="button" id="wd-lab6-find-completed" onClick={findCompleted} className="rounded bg-neutral-200 px-3 py-1.5">
          Find completed
        </button>
      </div>
      <div className="mb-2 flex flex-wrap gap-2">
        <input
          id="wd-lab6-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button type="button" id="wd-lab6-create-todo" onClick={create} className="rounded bg-green-600 px-3 py-1.5 text-white">
          Create
        </button>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <ul id="wd-lab6-todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className="mb-1 flex items-center gap-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
              aria-label={`Completed: ${todo.title}`}
            />
            <span>{todo.title}</span>
            <button type="button" onClick={() => remove(todo._id)} className="rounded bg-red-600 px-2 py-0.5 text-sm text-white">
              Delete
            </button>
          </li>
        ))}
      </ul>
      <a id="wd-lab6-todos-link" href={`${client.LAB6_API}/todos`}>
        Open the todos route
      </a>
    </div>
  );
}