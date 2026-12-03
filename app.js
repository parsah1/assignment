const { useState, useEffect } = React;
const h = React.createElement;

const STORAGE_KEY = "kanban-study-planner-tasks";

const COLUMNS = [
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" }
];

const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "ITEC3020 Final",
    description: "Review all notes and slides.",
    status: "todo"
  }
];

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return INITIAL_TASKS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

// Component 1: Individual Task Card
function TaskCard({ task, onEditTitle, onMoveTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  const selectId = "move-" + task.id;
  const editInputId = "edit-" + task.id;

  function handleStartEdit() {
    setDraftTitle(task.title);
    setIsEditing(true);
  }

  function handleSave(event) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onEditTitle(task.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  return h(
    "article",
    null,
    // Either show the inline edit form OR the task title
    isEditing
      ? h(
          "form",
          { onSubmit: handleSave },
          h("label", { htmlFor: editInputId }, "New title"),
          h("input", {
            id: editInputId,
            type: "text",
            value: draftTitle,
            onChange: event => setDraftTitle(event.target.value),
            required: true
          }),
          h(
            "div",
            null,
            h("button", { type: "submit" }, "Save"),
            h("button", { type: "button", onClick: handleCancel }, "Cancel")
          )
        )
      : h("h3", null, task.title),

    // Show description only if provided
    task.description ? h("p", null, task.description) : null,

    // Move dropdown
    h("label", { htmlFor: selectId }, "Move to"),
    h(
      "select",
      {
        id: selectId,
        value: task.status,
        onChange: event => onMoveTask(task.id, event.target.value)
      },
      COLUMNS.map(col =>
        h("option", { key: col.id, value: col.id }, col.label)
      )
    ),

    // Card action buttons
    h(
      "div",
      null,
      !isEditing
        ? h("button", { type: "button", onClick: handleStartEdit }, "Edit title")
        : null,
      h(
        "button",
        { type: "button", onClick: () => onDeleteTask(task.id) },
        "Delete"
      )
    )
  );
}

// Component 2: One Kanban Column
function TaskColumn({ column, tasks, onEditTitle, onMoveTask, onDeleteTask }) {
  return h(
    "section",
    null,
    h("h2", null, column.label, " ", h("span", null, tasks.length)),
    tasks.length === 0
      ? h("p", null, "No tasks yet.")
      : tasks.map(task =>
          h(TaskCard, {
            key: task.id,
            task: task,
            onEditTitle: onEditTitle,
            onMoveTask: onMoveTask,
            onDeleteTask: onDeleteTask
          })
        )
  );
}

// Component 3: Main Application
function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Save to localStorage whenever tasks changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: "task-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: trimmedTitle,
      description: description.trim(),
      status: "todo"
    };

    setTasks(prev => [...prev, newTask]);
    setTitle("");
    setDescription("");
  }

  function handleEditTitle(taskId, newTitle) {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    );
  }

  function handleMoveTask(taskId, newStatus) {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }

  function handleDeleteTask(taskId) {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }

  return h(
    "div",
    null,
    // Header & Total Count
    h(
      "header",
      null,
      h("h1", null, "Kanban Style Study Planner"),
      h("p", null, "Total tasks: ", h("span", null, tasks.length))
    ),

    // Add Task Form
    h(
      "form",
      { onSubmit: handleAddTask },
      h(
        "div",
        null,
        h("label", { htmlFor: "task-title" }, "Task title"),
        h("input", {
          id: "task-title",
          type: "text",
          placeholder: "e.g. Review Week 8 Slides",
          value: title,
          onChange: event => setTitle(event.target.value),
          required: true
        })
      ),
      h(
        "div",
        null,
        h("label", { htmlFor: "task-desc" }, "Description (optional)"),
        h("input", {
          id: "task-desc",
          type: "text",
          placeholder: "Add a little detail",
          value: description,
          onChange: event => setDescription(event.target.value)
        })
      ),
      h("button", { type: "submit" }, "+ Add task")
    ),

    // Three Fixed Columns
    h(
      "main",
      null,
      COLUMNS.map(column => {
        const columnTasks = tasks.filter(task => task.status === column.id);
        return h(TaskColumn, {
          key: column.id,
          column: column,
          tasks: columnTasks,
          onEditTitle: handleEditTitle,
          onMoveTask: handleMoveTask,
          onDeleteTask: handleDeleteTask
        });
      })
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));