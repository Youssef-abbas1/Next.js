"use client";

import { addTodo } from "@/lib/action";
import { useRouter } from "next/navigation";
import { useState } from "react";
import React from "react";

export const AddTodo = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      await addTodo(formData);
      router.push("/Todos/todooo");
    } catch (error) {
      console.error("Error adding todo:", error);
      alert("Failed to add todo. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-800 px-6 py-12 lg:px-8">
      {/* Glass Card */}
      <div className="w-full max-w-md rounded-2xl bg-white/10 p-8 shadow-2xl backdrop-blur-md border border-white/20">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Add New Todo
        </h2>

        <form action={handleSubmit} className="space-y-6">
          {/* Todo Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-200"
            >
              Todo Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              disabled={isSubmitting}
              className="mt-2 block w-full rounded-lg bg-white/10 px-3 py-2 text-white placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none sm:text-sm disabled:opacity-50"
              placeholder="Enter your todo title"
            />
          </div>

          {/* Todo body */}
          <div>
            <label
              htmlFor="body"
              className="block text-sm font-medium text-gray-200"
            >
              Todo Body
            </label>
            <textarea
              id="body"
              name="body"
              rows="3"
              required
              disabled={isSubmitting}
              className="mt-2 block w-full rounded-lg bg-white/10 px-3 py-2 text-white placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none sm:text-sm resize-none disabled:opacity-50"
              placeholder="Write something about this task..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-indigo-400 focus:ring-2 focus:ring-indigo-300 focus:outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Adding Todo..." : "Add Todo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodo;