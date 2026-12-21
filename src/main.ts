import { Todo } from "./types/Todo";
import { addTodo, deleteTodo, toggleTodo } from "./functions";
import { showError, hideError } from "./utils/error";
import { getTodos, saveTodos } from "./utils/todoStorage";
import { renderTodos } from "./utils/render";
import "./assets/scss/main.scss";

const todos: Todo[] = getTodos();

const todosEl = document.querySelector<HTMLUListElement>("#todos")!;
const newTodoFormEl =
	document.querySelector<HTMLFormElement>("#new-todo-form")!;
const todoStatusEl = document.querySelector<HTMLDivElement>("#todo-status")!;

// listen for click-events on the todo list
todosEl.addEventListener("click", (e: MouseEvent) => {
	const target = e.target as HTMLElement;

	if (target.classList.contains("todo-title")) {
		// toggle todo if click was on the todo-title element
		const todoId = Number(target.parentElement!.dataset.todoId);
		const result = toggleTodo(todoId, todos);

		// if toggle wasn't successful, show error
		if (!result.success) {
			showError(result.error);
			return;
		}

		// hide error
		hideError();

		// save todos
		saveTodos(todos);

		// at last, re-render todo list
		renderTodos(todos);
		todosEl.querySelector<HTMLButtonElement>(`[data-todo-id="${todoId}"] .todo-title`)?.focus();
		todoStatusEl.textContent = "Task status updated.";

	} else if (target.classList.contains("delete-todo")) {
		// delete todo if its delete button was activated
		e.stopPropagation();

		const todoId = Number(target.parentElement!.dataset.todoId);
		const currentRow = target.parentElement!;
		const currentIndex = Array.from(todosEl.children).indexOf(currentRow);
		const result = deleteTodo(todoId, todos);

		// if delete wasn't successful, show error
		if (!result.success) {
			showError(result.error);
			return;
		}

		// hide error
		hideError();

		// save todos
		saveTodos(todos);

		// at last, re-render todo list
		renderTodos(todos);
		const remainingRows = Array.from(todosEl.children);
		const nextRow = remainingRows[Math.min(currentIndex, remainingRows.length - 1)];
		const nextControl = nextRow?.querySelector<HTMLButtonElement>(".todo-title");
		if (nextControl) nextControl.focus();
		else document.querySelector<HTMLInputElement>("#new-todo-title")!.focus();
		todoStatusEl.textContent = "Task removed.";
	}
});

// create a new todo form
newTodoFormEl.addEventListener("submit", (e: SubmitEvent) => {
	e.preventDefault();

	const newTodoTitle =
		document.querySelector<HTMLInputElement>("#new-todo-title")!.value;

	const result = addTodo(newTodoTitle, todos);

	if (!result.success) {
		showError(result.error);
		return;
	}

	hideError();
	saveTodos(todos);

	// empty input
	document.querySelector<HTMLInputElement>("#new-todo-title")!.value = "";

	// render all todos
	renderTodos(todos);
	todoStatusEl.textContent = "Task added.";
});

// hide error on reset
newTodoFormEl.addEventListener("reset", () => {
	hideError();
	todoStatusEl.textContent = "Task field cleared.";
});

// render all todos
renderTodos(todos);
