import React, { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [descriptionValue, setDescriptionValue] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");

  const addTodo = () => {
    if (inputValue.trim() && descriptionValue.trim() && dateValue.trim()) {
      const newTodo = {
        id: Date.now(),
        title: inputValue,
        description: descriptionValue,
        date: dateValue,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTodos([...todos, newTodo]);
      setInputValue("");
      setDescriptionValue("");
      setDateValue("");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditValue(todo.title);
    setEditDescription(todo.description);
    setEditDate(todo.date);
  };

  const saveEdit = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editingId
          ? {
              ...todo,
              title: editValue,
              description: editDescription,
              date: editDate,
            }
          : todo
      )
    );
    setEditingId(null);
    setEditValue("");
    setEditDescription("");
    setEditDate("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
    setEditDescription("");
    setEditDate("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex justify-center items-center p-4">
      <div className="bg-gray-800/50 backdrop-blur-xl border border-cyan-400/30 rounded-3xl p-8 w-full max-w-2xl shadow-2xl shadow-cyan-500/20">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
            🚀 FutureTask Pro
          </h1>
          <p className="text-gray-300 text-lg">
            Quantum Task Management System
          </p>
        </div>

        {/* Add Task Section */}
        <div className="bg-gray-700/30 rounded-2xl p-6 mb-6 border border-purple-400/20">
          <h3 className="text-xl font-semibold text-cyan-300 mb-4">
            Add New Mission
          </h3>
          <div className="space-y-4">
            <input
              className="w-full px-4 py-3 bg-gray-600/50 border border-cyan-400/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              type="text"
              placeholder="Task Title"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTodo()}
            />
            <input
              className="w-full px-4 py-3 bg-gray-600/50 border border-cyan-400/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              type="text"
              placeholder="Task Description"
              value={descriptionValue}
              onChange={(e) => setDescriptionValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTodo()}
            />
            <input
              className="w-full px-4 py-3 bg-gray-600/50 border border-cyan-400/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              type="date"
              value={dateValue}
              onChange={(e) => setDateValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTodo()}
            />
            <button
              onClick={addTodo}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              ➕ Launch Mission
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-cyan-300 mb-4">
            Active Missions ({todos.length})
          </h3>

          {todos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🌌</div>
              <p className="text-gray-400 text-lg">
                No missions detected in the quantum field
              </p>
              <p className="text-gray-500">Add your first mission above</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`bg-gray-700/30 border rounded-xl p-4 transition-all duration-300 hover:bg-gray-600/40 ${
                  todo.completed
                    ? "border-green-400/30 bg-green-900/20"
                    : "border-purple-400/20"
                }`}
              >
                {editingId === todo.id ? (
                  <div className="space-y-3">
                    <input
                      className="w-full px-3 py-2 bg-gray-600/50 border border-cyan-400/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                    />
                    <input
                      className="w-full px-3 py-2 bg-gray-600/50 border border-cyan-400/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                    <input
                      className="w-full px-3 py-2 bg-gray-600/50 border border-cyan-400/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                      >
                        💾 Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4
                          className={`font-semibold text-lg ${
                            todo.completed
                              ? "line-through text-gray-400"
                              : "text-white"
                          }`}
                        >
                          {todo.title}
                        </h4>
                        <p
                          className={`text-gray-300 mt-1 ${
                            todo.completed ? "line-through" : ""
                          }`}
                        >
                          {todo.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            📅 {new Date(todo.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            ⏰ {new Date(todo.createdAt).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => toggleComplete(todo.id)}
                          className={`p-2 rounded-lg transition-all duration-200 ${
                            todo.completed
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-yellow-600 hover:bg-yellow-700"
                          }`}
                          title={
                            todo.completed
                              ? "Mark as incomplete"
                              : "Mark as complete"
                          }
                        >
                          {todo.completed ? "✅" : "⏳"}
                        </button>
                        <button
                          onClick={() => startEdit(todo)}
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200"
                          title="Edit mission"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors duration-200"
                          title="Delete mission"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-gray-600/30">
          <p className="text-gray-400 text-sm">
            Powered by Quantum Processing Unit v2.1
          </p>
        </div>
      </div>
    </div>
  );
}

