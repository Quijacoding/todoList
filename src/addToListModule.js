import { categoryLoad } from "."
import { ToDoEntry } from "./todoEntryModule"
export {categoryLoad} from "."

const listCategories = ["default", "work", "school", "thing 2", "thing 3", "thing 4", "thing 5"]



const todoLists = {}

listCategories.forEach(category => {
    todoLists[category] = []
})



function addToList(title, description, dueDate, priority, notes, category) {

    const normalized = (category + "").toLowerCase() || "default"
    const entry = new ToDoEntry(title, description, dueDate, priority, notes, normalized)

    if (listCategories.includes(normalized)) {
        todoLists[normalized].push(entry)
    } else {
        todoLists["default"].push(entry)
    }
}

function newCategory(newCategory) {
    const normalized = newCategory.toLowerCase();
    if (!listCategories.includes(normalized)) {
        listCategories.push(normalized)
        todoLists[normalized] = []
        categoryLoad()
        console.log(listCategories)
    }


}

function loadFromLocalStorage() {
    const savedData = JSON.parse(localStorage.getItem("todoData"))
    if (!savedData) return;

    for (const key in todoLists) {
        delete todoLists[key]
    }
    
    for (const key in savedData) {
        todoLists[key] = savedData[key].map(todo => 
            new ToDoEntry(
                todo.title,
                todo.description,
                todo.dueDate,
                todo.priority,
                todo.notes,
                key
            )
        )
    }
}

export {addToList, todoLists, newCategory, listCategories, loadFromLocalStorage}