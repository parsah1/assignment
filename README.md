## 1. ITEC 3020 A2 
- Seul (Ashley) Lee
  - 221928585
- Parsa Hosseinpouriantaheri
  - 220762274

## 2. Theme and Design

We chose the Student study planner theme. We settled on using an earthy pastel color palette for the webpage. We used an earthy cream background and the Crimson Text font to give the webpage (Pen&Paper) the feel of a paper planner.
We used white task cards to make them stand out from the background. 

We went for pastel green to highlight the Add Task button and the column counts, and the total count to highlight the nature-inspired direction we were going for. 
The pastel pink makes the Delete button easy to spot without being too harsh on the eyes when next to the other colors.

The columns for To Do, In Progress, and Done sit side by side in an desktop environment and are vertical on smaller screens to keep the cards and their controls easy to read and use.

## 3. Features, How to Run, and CDN Resources

### Features

A Kanban-style study planner built with React.
- Three columns: To Do, In Progress, Done, each showing a task count.
- Add a task with a title (required) and a description (optional). New tasks go to To Do.
- Edit a task's title, or delete a task.
- Move a task between columns with "Move To" radio buttons.
- A header shows the total number of tasks.
- Tasks are saved in localStorage and stay after a refresh.

### How to Open and Test
1. Unzip the folder. Keep `index.html`,`app.js` and `style.css` together.
2. Open `index.html` in Chrome, Edge, or Firefox. You need an internet connection to load React.
3. Add a task, move it between columns, edit its title, and move it to another column.
4. Refresh the page to check that the tasks are still there.
5. Delete the task and refresh again to confirm it stays deleted.

### CDN Resources
- React 18.3.1: https://unpkg.com/react@18.3.1/umd/react.development.js
- ReactDOM 18.3.1: https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js
- Google Fonts (Crimson Text): https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&display=swap
