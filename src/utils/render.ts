import { Todo } from "../types/Todo";

// render output to an HTML element
export const render = (element: HTMLElement, html: string) => {
	element.innerHTML = html;
};

// render todos
export const renderTodos = (todos: Todo[]) => {
	render(
		document.querySelector<HTMLUListElement>("#todos")!,
		transformTodosToHtml(todos)
	);
	const emptyState = document.querySelector<HTMLParagraphElement>("#empty-state");
	if (emptyState) emptyState.hidden = todos.length > 0;
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
}[char]!));

// transform todos to HTML(-string)
export const transformTodosToHtml = (todos: Todo[]) => {
	return todos
		.map((todo) => {
			const title = escapeHtml(todo.title);
			return `<li class="list-group-item todo ${todo.completed ? 'completed' : ''}" data-todo-id="${todo.id}">
				<button type="button" class="todo-title" aria-pressed="${todo.completed}">${title}</button>
				${todo.completed
					? `<button type="button" class="delete-todo" aria-label="Delete task: ${title}">Delete</button>`
					: ''
				}
			</li>`;
		})
		.join("");
};
