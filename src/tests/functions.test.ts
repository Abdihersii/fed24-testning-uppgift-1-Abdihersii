/**
 * 🧑🏽‍💻 Write your tests here 🧪
 *
 * - add todo
 *   - should add a todo to an empty list (3)
 *   - should add a todo to an existing list of todos (3)
 *   - should return error and not add a todo if title is empty (2)
 *   - should return error and not add a todo with title shorter than 3 characters (2)
 * - toggle todo
 *   - should return error if todo not found (1)
 *   - should toggle a completed todo to not completed (2)
 *   - should toggle a not completed todo to completed (2)
 * - delete todo
 *   - should return error if todo not found (1)
 *   - should delete the correct todo from an existing list of todos (2)
 */
import { addTodo, deleteTodo, toggleTodo } from "../functions";
import { Todo } from "../types/Todo";
import { describe, it, expect } from "vitest";

describe("add todo", () => {
	it.todo("should add a todo to an empty list", () => {});

	it.todo("should add a todo to an existing list of todos", () => {});

	it.todo("should return error and not add a todo if title is empty", () => {});

	it.todo("should return error and not add a todo with title shorter than 3 characters", () => {});
});

describe("toggle todo", () => {
	it.todo("should return error if todo not found", () => {});

	it.todo("should toggle a completed todo to not completed", () => {});

	it.todo("should toggle a not completed todo to completed", () => {});
});

describe("delete todo", () => {
	it.todo("should return error if todo not found", () => {});

	it.todo("should delete the correct todo from an existing list of todos", () => {});
});
