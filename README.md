## 📚 What I Learned

https://todo-mrdts.netlify.app/

Building this project was a practical deep dive into the fundamentals of JavaScript and DOM manipulation. Here are the key technical skills I developed:

* **Data Structures & State Management:**
    * Learned how to use **Arrays** to maintain a list of tasks.
    * Implemented **Objects** within those arrays (e.g., `{ text: "Task 1", id: 123 }`) to group related data for each to-do item, rather than just using simple strings.

* **DOM Manipulation:**
    * Gained experience selecting HTML elements using JavaScript selectors.
    * Learned to dynamically modify the User Interface (UI) by reading values from input fields and updating the DOM in real-time.

* **Dynamic Element Creation:**
    * Moved away from hard-coded HTML to using `document.createElement()` and `appendChild()`. This allowed the app to generate new list items (`<li>`) and buttons programmatically whenever a user adds a task.

* **Problem Solving & Logic:**
    * **The Delete Feature:** I faced a specific challenge with the delete button logic—figuring out how to remove the correct item from both the visual list and the internal data array. Solving this improved my understanding of **Event Delegation** and finding parent nodes in the DOM.

