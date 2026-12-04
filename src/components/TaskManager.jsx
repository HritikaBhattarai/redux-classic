
// Import useState to manage the input field
import { useState } from "react";

// Import Redux hooks
import { useSelector, useDispatch } from "react-redux";

// Import all action creators
import { addTask, completeTask, deleteTask } from "../redux/actions";

// TaskManager component
function TaskManager() {

  // Get the tasks array from the Redux store
  const tasks = useSelector((state) => state.tasks);

  // Get the dispatch function
  const dispatch = useDispatch();

  // Store the text entered in the input field 
  const [taskText, setTaskText] = useState("");

  // Function to handle adding a task
  const handleAddTask = () => {

    // Prevent adding an empty task
    if (taskText.trim() === "") {
      return;
    }

    // Dispatch the addTask action
    dispatch(addTask(taskText));

    // Clear the input field
    setTaskText("");
  };

  // Function to handle completing a task
  const handleCompleteTask = (taskId) => {

    // Dispatch the completeTask action with the task ID
    dispatch(completeTask(taskId));
  };

  // Function to handle deleting a task
  const handleDeleteTask = (taskId) => {

    // Dispatch the deleteTask action with the task ID
    dispatch(deleteTask(taskId));
  };

  return (
    <div>
      <h1>Task Manager</h1>

      {/* Input field to enter a new task */}
      <input
        type="text"
        placeholder="Enter a task"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />

      {/* Button to add a task */}
      <button onClick={handleAddTask}>
        Add Task
      </button>

      {/* Display the total number of tasks */}
      <p>Total Tasks: {tasks.length}</p>

      {/* Display a message if no tasks exist */}
      {tasks.length === 0 ? (
        <p>No tasks available. Add a new task!</p>
      ) : (
        <ul>
          {/* Loop through the tasks array */}
          {tasks.map((task) => (
            <li key={task.id}>

              {/* Display task text */}
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none"
                }}
              >
                {task.text}
              </span>

              {/* Complete button */}
              <button
                onClick={() => handleCompleteTask(task.id)}
                disabled={task.completed}
              >
                Complete
              </button>

              {/* Delete button */}
              <button
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Export the component
export default TaskManager;
