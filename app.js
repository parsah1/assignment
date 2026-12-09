//react tools for the webpage
const { useState, useEffect } = React;
const h = React.createElement;

//storage to save the tasks in the browser
const STORAGE_KEY = "penandpaper-study-planner-tasks";
// three colimns tasks can be moved between
const COLUMNS = [
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" }
];

//the starting task that gets pre written
const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "ITEC3020 Final",
    description: "Review notes and slides (note: Theres a lot of them.)",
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

// the individual task cards
function TaskCard({ task, onEditTitle, onMoveTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  const moveId = "move-" + task.id;
  const editInputId = "edit-" + task.id;

  function handleStartEdit() {
    setDraftTitle(task.title);
    setIsEditing(true);
  }

//saves the new task title if its not empty

  function handleSave(event) {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onEditTitle(task.id, trimmed);
    setIsEditing(false);
  }

//cancels editing and keeps the old title
  function handleCancel() {
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  return h(
    "article",
    null,
    // shows the edit form or the task title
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

    // show the description if one was given
    task.description ? h("p", null, task.description) : null,

    // radio buttons to move the task
    h(
      "div",
      { className: "move-task", role: "group", "aria-labelledby": moveId },
      h("span", { id: moveId }, "Move to:"),
      COLUMNS.map(col =>
        h(
          "label",
          { key: col.id },
          h("input", {
            type: "radio",
            name: moveId,
            value: col.id,
            checked: task.status === col.id,
            onChange: event => onMoveTask(task.id, event.target.value)
          }),
          col.label
        )
      )
    ),

    // card action (delete and edit) buttons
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

// one of the task columns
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

// the main app
function App() {
  // keeps track of tasks and their texts in the form
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // saves tasks in the browser when the list changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn("Could not save study planner tasks.", error);
    }
  }, [tasks]);

  //adds a task to in the to do column/section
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
  //edits the title of a task
  function handleEditTitle(taskId, newTitle) {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    );
  }
  //moves a task to another column/section
  function handleMoveTask(taskId, newStatus) {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }
  //deletes a task from the tasks
  function handleDeleteTask(taskId) {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }

  return h(
    "div",
    null,
    // the title and total number for the tasks
    h(
      "header",
      null,
      h("h1", null, "Pen&Paper To Do List"),
      h("p", null, "Total tasks: ", h("span", null, tasks.length))
    ),

    // form for adding a task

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

    // the three task columns/sections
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
//shows the app on the webpage
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));

