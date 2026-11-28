const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let tasks = [];

function addTask() {
  rl.question("Enter the task: ", function (task) {
    tasks.push(task);
    console.log("Task added!");
    askCommand();
  });
}

function removeTask() {
  if (tasks.length === 0) {
    console.log("No tasks to remove.");
    askCommand();
    return;
  }
  displayTasks();
  rl.question("Enter the task number to remove: ", function (answer) {
    let number = Number(answer);
    if (number >= 1 && number <= tasks.length) {
      tasks.splice(number - 1, 1);
      console.log("Task removed!");
    } else {
      console.log("Invalid number.");
    }
    askCommand();
  });
}

function displayTasks() {
  if (tasks.length === 0) {
    console.log("Your to-do list is empty.");
    return;
  }
  console.log("Your tasks:");
  for (let i = 0; i < tasks.length; i++) {
    console.log((i + 1) + ". " + tasks[i]);
  }
}

function clearTasks() {
  tasks = [];
  console.log("All tasks cleared!");
}

function askCommand() {
  rl.question("Enter command (add, remove, view, clear, exit): ", function (input) {
    let command = input.toLowerCase();

    if (command === "add") {
      addTask();
    } else if (command === "remove") {
      removeTask();
    } else if (command === "view") {
      displayTasks();
      askCommand();
    } else if (command === "clear") {
      clearTasks();
      askCommand();
    } else if (command === "exit") {
      console.log("Goodbye!");
      rl.close();
    } else {
      console.log("Unknown command. Try again.");
      askCommand();
    }
  });
}

askCommand();