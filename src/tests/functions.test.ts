// src/tests/functions.test.ts
import { addTodo, toggleTodo, deleteTodo } from "../functions";
import { Todo } from "../types/Todo";
import { beforeEach, describe, it, expect } from "vitest";

// 🎯 Testgrupp: addTodo
describe("addTodo", () => {
	let todos: Todo[];

	beforeEach(() => {
		todos = []; // 🧹 Återställ före varje test
	});

	// 📥 Lägga till en todo i en tom lista
	it("📥 should add a todo to an empty list", () => {
		const result = addTodo("New Todo", todos);
		expect(result.success).toBe(true);
		expect(todos).toHaveLength(1);
		expect(todos[0].title).toBe("New Todo");
	});

	// 📚 Lägga till en todo i en befintlig lista
	it("📚 should add a todo to an existing list of todos", () => {
		todos = [
			{ id: 1, title: "First Todo", completed: false },
			{ id: 2, title: "Second Todo", completed: true },
		];
		const result = addTodo("Third Todo", todos);
		expect(result.success).toBe(true);
		expect(todos).toHaveLength(3);
		expect(todos[2].title).toBe("Third Todo");
	});

	// 🚫 Felhantering: Tom titel
	it("🚫 should return error and not add a todo if title is empty", () => {
		const result = addTodo("", todos);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error).toBe("Title cannot be empty");
		}
	});

	it("should reject whitespace-only titles", () => {
		const result = addTodo(" \t ", todos);
		expect(result.success).toBe(false);
		expect(todos).toHaveLength(0);
	});

	it("should trim a valid title before saving it", () => {
		const result = addTodo("  Review release  ", todos);
		expect(result.success).toBe(true);
		expect(todos[0].title).toBe("Review release");
	});

	// 📏 Felhantering: Titel för kort
	it("📏 should return error and not add a todo with title shorter than 3 characters", () => {
		const result = addTodo("Hi", todos);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error).toBe("Title must be at least 3 characters long");
		}
	});
});

// 🎯 Testgrupp: toggleTodo
describe("toggleTodo", () => {
	let todos: Todo[];

	beforeEach(() => {
		todos = [
			{ id: 1, title: "First Todo", completed: false },
			{ id: 2, title: "Second Todo", completed: true },
		];
	});

	// 🔍 Todo hittades inte
	it("🔍 should return error if todo not found", () => {
		const result = toggleTodo(3, todos);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error).toBe("Todo not found");
		}
	});

	// 🔄 Toggle completed till not completed
	it("🔄 should toggle a completed todo to not completed", () => {
		const result = toggleTodo(2, todos);
		expect(result.success).toBe(true);
		expect(todos[1].completed).toBe(false);
	});

	// 🔄 Toggle not completed till completed
	it("🔄 should toggle a not completed todo to completed", () => {
		const result = toggleTodo(1, todos);
		expect(result.success).toBe(true);
		expect(todos[0].completed).toBe(true);
	});
});

// 🎯 Testgrupp: deleteTodo
describe("deleteTodo", () => {
	let todos: Todo[];

	beforeEach(() => {
		todos = [
			{ id: 1, title: "First Todo", completed: false },
			{ id: 2, title: "Second Todo", completed: true },
		];
	});

	// 🔍 Todo hittades inte
	it("🔍 should return error if todo not found", () => {
		const result = deleteTodo(3, todos);
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error).toBe("Todo not found");
		}
	});

	// 🗑️ Ta bort rätt todo
	it("🗑️ should delete the correct todo from an existing list of todos", () => {
		const result = deleteTodo(1, todos);
		expect(result.success).toBe(true);
		expect(todos).toHaveLength(1);
	});
});
