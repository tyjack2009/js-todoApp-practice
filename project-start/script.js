// Your Todo List App implementation will go here!

// use querySelector() for each HTML element id and querySelectorAll() for list items
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const errorMessage = document.querySelector("#error-message");

// we will interact with the todo list after we figure out how to add list items
const todoList = document.querySelector("#todo-list");

// most likely we will need to store list items/objects into a new array
// original array should stay blank
let todoItems = [];

// we probably need some functionality to add itmes to the todoList array as objects to pull info from
function addtodoItems(todoEntry) {
  const newtodoItem = {
    todoText: todoEntry,
    todoEntryDate: Date().toString(),
    todoCompletion: false,
    todoCompletionDate: null, // leaving at null until we add completion function
  };
  //  we need to add the new object item to our array todoItems
  todoItems.push(newtodoItem);
}

// we should save our todoItems in local storage
function saveTodoItems() {
  localStorage.setItem("todoItems", JSON.stringify(todoItems));
}

// we should also retrieve our items from local storage when loading the browser
function loadTodoItems() {
  const savedTodoItems = localStorage.getItem("todoItems");

  // our savedTodoItems need to convert back to JS values from JSON
  // if we find any saved todo items in local storage
  if (savedTodoItems) {
    todoItems = JSON.parse(savedTodoItems);
  }
}

// we need a function to handle the "Add todo" button (submit) lives in the form
// we need to listen to what happens in the form area of the html
// we need to bypass the default handling
todoForm.addEventListener("submit", todoSubmit); // listening for html type="submit"

function todoSubmit(event) {
  event.preventDefault();

  // we have to do stuff with our text input after we use the submit button
  const userTodoText = todoInput.value.trim(); // remove start/end spaces

  // check that something was submitted
  if (!userTodoText) {
    showErrorMessage("Todo Item cannot be empty");
    return;
  }

  // check that submission is more than 3 chars
  if (userTodoText.length < 3) {
    showErrorMessage("Todo must be at least 3 characters long.");
    return;
  }
  // after the filter checks set up for next entry
  showErrorMessage(""); // show blank error or clear error
  addtodoItems(userTodoText);
  saveTodoItems();
  todoInput.value = ""; // Clear the input for the next entry
  console.log("New todo added. Current list:", todoItems);
}

// need to build showErrorMessage function
function showErrorMessage(errorMessage) {
  errorMessage.textContent = errorMessage;

  if (errorMessage) {
    console.log(errorMessage);
  }

}

// // Manual DEBUG
// console.log("Testing local storage...");
// // 1. Add a todoItem
// addtodoItems("Test Item 1");
// console.log("Items to local storage:", todoItems);

// // 2. Save to local storage
// saveTodoItems();
// console.log("Saved to storage.");

// // 3. clear local storage
// todoItems = [];
// console.log("Memory cleared:", todoItems);

// // 4. Load local storage
// loadTodoItems();
// console.log("Restored from storage:", todoItems);

