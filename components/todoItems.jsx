"use client";

import React, { useState, useTransition } from "react";
import { toggleTodo, updateTodo, deleteTodo } from "@/lib/action";

export default function TodoItem({ todo }) {
  const [isPending, startTransition] = useTransition();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [body, setBody] = useState(todo.body || "");

  // Toggle done status
  const toggleData = () => {
    startTransition(async () => {
      try {
        await toggleTodo(todo._id, !todo.isDone);
      } catch (error) {
        console.error("Error toggling todo:", error);
        alert("Failed to toggle todo status. Please try again.");
      }
    });
  };

  // Update todo
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert("Title and description are required");
      return;
    }
    startTransition(async () => {
      try {
        await updateTodo(todo._id, { title: title.trim(), body: body.trim() });
        setShowModal(false);
      } catch (error) {
        console.error("Error updating todo:", error);
        alert("Failed to update todo. Please try again.");
      }
    });
  };

  // Delete todo
  const handleDelete = () => {
      startTransition(async () => {
        try {
          await deleteTodo(todo._id);
        } catch (error) {
          console.error("Error deleting todo:", error);
          alert("Failed to delete todo. Please try again.");
        }
      });

  };

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-2xl w-full max-w-lg shadow-2xl border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Edit Todo</h2>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800">
                  Description
                </label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={4}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                />
              </div>
              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 font-medium shadow-md transition-all duration-200 transform hover:scale-105"
                >
                  {isPending ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Todo Item */}
      <li className="flex items-center justify-between py-6 px-4 bg-white shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Left side: checkbox + info */}
        <div className="flex items-start gap-4 flex-1">
          <input
            type="checkbox"
            checked={todo.isDone}
            onChange={toggleData}
            className="w-6 h-6 mt-1 accent-green-500 rounded-full border-2 border-gray-300 focus:ring-green-400"
            disabled={isPending}
          />
          <div className="flex-1">
            <h3
              className={`text-xl font-semibold ${
                todo.isDone ? "line-through text-gray-400" : "text-gray-900"
              }`}
            >
              {todo.title}
            </h3>
            <p className="text-base text-gray-600 mt-2 leading-relaxed">
              {todo.body || "No description provided."}
            </p>
          </div>
        </div>

        {/* Right side: actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowModal(true)}
            className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-md transition-all duration-200 transform hover:scale-105"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-md transition-all duration-200 transform hover:scale-105"
          >
            Delete
          </button>
        </div>
      </li>
    </>
  );
}