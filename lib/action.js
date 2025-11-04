
"use server";

import { redirect } from "next/navigation";
import { dbConnect } from "@/lib/dbMongo";
import { Todo } from "./models/Todos";
import { revalidatePath } from "next/cache";

dbConnect();

// Create Todo
export async function addTodo(formData) {
   const title = formData.get("title");
   const body = formData.get("body");

   if (!title || !body) {
      throw new Error("Title and body are required");
   }

   await Todo.create({ title, body, isDone: false });
   // Remove redirect here since we're handling navigation on the client side
}

// Toggle done
export async function toggleTodo(id, isDone) {
   try {
      await Todo.findByIdAndUpdate(id, { isDone });
      revalidatePath("/Todos/todooo");
   } catch (error) {
      console.error("Error toggling todo:", error);
      throw new Error("Failed to toggle todo status");
   }
}

// Update todo
export async function updateTodo(id, data) {
   try {
      await Todo.findByIdAndUpdate(id, data);
      revalidatePath("/Todos/todooo");
   } catch (error) {
      console.error("Error updating todo:", error);
      throw new Error("Failed to update todo");
   }
}

// Delete todo
export async function deleteTodo(id) {
   try {
      await Todo.findByIdAndDelete(id);
      revalidatePath("/Todos/todooo");
   } catch (error) {
      console.error("Error deleting todo:", error);
      throw new Error("Failed to delete todo");
   }
}