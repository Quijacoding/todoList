import "./styles.css";
import { addToList, todoLists, newCategory, loadFromLocalStorage } from "./addToListModule";


const body = document.querySelector("body")
const div = document.createElement("div")




function mainPageLoad () {
    const h1 = document.createElement("h1");
    h1.textContent = "Todotopia"
    body.appendChild(h1)
}

function detailsListed (todo = {}, category) {

    const container = document.createElement("div")
    const form = document.createElement("form")
    container.classList.add("editPage")




    const labelTitle = document.createElement("label")
    const inputTitle = document.createElement("input")
    labelTitle.htmlFor = "title"
    labelTitle.innerText = "Title"
    inputTitle.type = "text"
    inputTitle.size = "10"
    inputTitle.id = "title"
    inputTitle.value = todo.title || ""
    inputTitle.setAttribute('required', '')

    const labelDescription = document.createElement("label")
    const inputDescription = document.createElement("input")
    labelDescription.htmlFor = "description"
    labelDescription.innerText = "description"
    inputDescription.type = "text"
    inputDescription.size = "20"
    inputDescription.id = "description"
    inputDescription.value = todo.description || ""
    inputDescription.setAttribute('required', '')

    const labelDueDate = document.createElement("label")
    const inputDueDate = document.createElement("input")
    labelDueDate.htmlFor = "Due Date"
    labelDueDate.innerText = "Due Date"
    inputDueDate.type = "date"
    inputDueDate.size = "20"
    inputDueDate.id = "dueDate"
    inputDueDate.value = todo.dueDate || ""
    inputDueDate.setAttribute('required', '')

    const labelNotes = document.createElement("label")
    const inputNotes = document.createElement("input")
    labelNotes.htmlFor = "notes"
    labelNotes.innerText = "notes"
    inputNotes.type = "text"
    inputNotes.size = "20"
    inputNotes.id = "notes"
    inputNotes.value = todo.notes || ""

    const labelSelect = document.createElement("label")
    const inputSelect = document.createElement("select")
    labelSelect.htmlFor = "select"
    labelSelect.innerText = "Priority:"
    inputSelect.id = "priority"
    inputSelect.name = "priority"
    
    const option1 = document.createElement("option")
    const option2 = document.createElement("option")
    const option3 = document.createElement("option")
    option1.value = "not important"
    option1.innerText = "Not Important"
    option2.value = "important"
    option2.innerText = "Important"
    option3.value = "very important"
    option3.innerText = "Very important"

    inputSelect.appendChild(option1)
    inputSelect.appendChild(option2)
    inputSelect.appendChild(option3)

    inputSelect.appendChild(option1)
    inputSelect.appendChild(option2)
    inputSelect.appendChild(option3)



    
    form.appendChild(labelTitle)
    form.appendChild(inputTitle)
    form.appendChild(labelDescription)
    form.appendChild(inputDescription)
    form.appendChild(labelDueDate)
    form.appendChild(inputDueDate)
    form.appendChild(labelNotes)
    form.appendChild(inputNotes)
    form.appendChild(labelSelect)
    form.appendChild(inputSelect)



    const submit = document.createElement("button")
    submit.type = "submit"
    submit.value = "submit"
    submit.textContent = "Submit desu"
    form.appendChild(submit)

    form.addEventListener("submit", (e) => {
        e.preventDefault()



        todo.title = inputTitle.value;
        todo.description = inputDescription.value;
        todo.notes = inputNotes.value;
        todo.dueDate = inputDueDate.value
        todo.priority = inputSelect.value
        const dialog = document.getElementById("edit")
        console.log(inputDueDate.value)


        dialog.close()
        const headers = document.querySelectorAll(".divSide h1")
        headers.forEach(h => {
         if (h.textContent === category.toLowerCase()) {
            h.click();
         }
        })
        localStorage.setItem("todoData", JSON.stringify(todoLists))

    })

    container.appendChild(form)


    return container




}


function addNewToDo (category, dialog) {
    const container = document.createElement("div")
    const form = document.createElement("form")
    container.classList.add("editPage")




    const labelTitle = document.createElement("label")
    const inputTitle = document.createElement("input")
    labelTitle.htmlFor = "title"
    labelTitle.innerText = "Title"
    inputTitle.type = "text"
    inputTitle.size = "10"
    inputTitle.id = "title"
    inputTitle.value = ""
    inputTitle.setAttribute('required', '')
    

    const labelDescription = document.createElement("label")
    const inputDescription = document.createElement("input")
    labelDescription.htmlFor = "description"
    labelDescription.innerText = "description"
    inputDescription.type = "text"
    inputDescription.size = "20"
    inputDescription.id = "description"
    inputDescription.value = ""
    inputDescription.setAttribute('required', '')

    const labelDueDate = document.createElement("label")
    const inputDueDate = document.createElement("input")
    labelDueDate.htmlFor = "Due Date"
    labelDueDate.innerText = "Due Date"
    inputDueDate.type = "date"
    inputDueDate.size = "20"
    inputDueDate.id = "dueDate"
    inputDueDate.value = ""
    inputDueDate.setAttribute('required', '')

    const labelNotes = document.createElement("label")
    const inputNotes = document.createElement("input")
    labelNotes.htmlFor = "notes"
    labelNotes.innerText = "notes"
    inputNotes.type = "text"
    inputNotes.size = "20"
    inputNotes.id = "notes"
    inputNotes.value =  ""

    const labelSelect = document.createElement("label")
    const inputSelect = document.createElement("select")
    labelSelect.htmlFor = "select"
    labelSelect.innerText = "Priority:"
    inputSelect.id = "priority"
    inputSelect.name = "priority"
    
    const option1 = document.createElement("option")
    const option2 = document.createElement("option")
    const option3 = document.createElement("option")
    option1.value = "not important"
    option1.innerText = "Not Important"
    option2.value = "important"
    option2.innerText = "Important"
    option3.value = "very important"
    option3.innerText = "Very important"

    inputSelect.appendChild(option1)
    inputSelect.appendChild(option2)
    inputSelect.appendChild(option3)




    
    form.appendChild(labelTitle)
    form.appendChild(inputTitle)
    form.appendChild(labelDescription)
    form.appendChild(inputDescription)
    form.appendChild(labelDueDate)
    form.appendChild(inputDueDate)
    form.appendChild(labelNotes)
    form.appendChild(inputNotes)
    form.appendChild(labelSelect)
    form.appendChild(inputSelect)


    const submit = document.createElement("button")
    submit.type = "submit"
    submit.value = "submit"
    submit.textContent = "Submit desu"
    form.appendChild(submit)

    form.addEventListener("submit", (e) => {
        e.preventDefault()

        if (labelTitle === "" && labelDescription === "" && labelDueDate === "" && labelNotes) {
            return
        }


        addToList(inputTitle.value, inputDescription.value, inputDueDate.value, inputSelect.value, inputNotes.value, category)

        dialog.close()

        const headers = document.querySelectorAll(".divSide h1")
        headers.forEach(h => {
         if (h.textContent === category.toLowerCase()) {
            h.click();
         }
        })
                localStorage.setItem("todoData", JSON.stringify(todoLists))


    })

    container.appendChild(form)


    return container




}

function editScreen (todo, category) {
    const oldDialog = document.getElementById("edit")
   if (oldDialog) oldDialog.remove()
    
    const dialog = document.createElement("dialog")
    dialog.id = "edit"


    const p = document.createElement("p")
    p.textContent = "testing testing"

    const detailedField = detailsListed(todo, category)

    const button = document.createElement("button")
    button.innerText = "Close"
    button.addEventListener("click", () => {
        dialog.close()
    })
    
    dialog.appendChild(p)
    dialog.appendChild(detailedField)
    dialog.appendChild(button)
    document.body.appendChild(dialog)
    dialog.showModal()
    window.addEventListener = function(event) {
        if (event.target == dialog) {
            dialog.close()
        }
    }
    

}


function newEntryPage (category) {
    const oldDialog = document.getElementById("edit")
   if (oldDialog) oldDialog.remove()
    
    const dialog = document.createElement("dialog")
    dialog.id = "edit"
    


    const p = document.createElement("p")
    p.textContent = "testing testing"

    const addNewTodo = addNewToDo(category, dialog)

    const button = document.createElement("button")
    button.innerText = "Close"
    button.addEventListener("click", () => {
        dialog.close()
    })
    
    dialog.appendChild(p)
    dialog.appendChild(addNewTodo)
    dialog.appendChild(button)
    document.body.appendChild(dialog)
    dialog.showModal()
    window.addEventListener = function(event) {
        if (event.target == dialog) {
            dialog.close()
        }
    }
    

}

function newCategoryPage () {
    
    
    const dialog = document.createElement("dialog")
    dialog.id = "edit"

    const form = document.createElement("form")

    const div = document.createElement("div")

    const titleLabel = document.createElement("label")
    titleLabel.innerText = "New Category Title:"

    const titleInput = document.createElement("input")
    titleLabel.htmlFor = "title"
    titleLabel.innerText = "Title"
    titleInput.type = "text"
    titleInput.size = "10"
    titleInput.id = "title"
    titleInput.value = ""
    titleInput.setAttribute('required', '')






    div.appendChild(titleLabel)
    div.appendChild(titleInput)
    dialog.appendChild(div)



    const closeButton = document.createElement("button")
    closeButton.innerText = "Close"
    closeButton.type = "button"
    closeButton.addEventListener("click", () => {
        dialog.close()
    })

    const submitButton = document.createElement("button")
    submitButton.innerText = "Submit"
    submitButton.type = "submit"

    form.appendChild(submitButton)
    form.appendChild(closeButton)
    dialog.appendChild(form)
    document.body.appendChild(dialog)

    form.addEventListener("submit", (e) => {
        e.preventDefault()
        const newCat = titleInput.value.trim();
        if (newCat) {
            newCategory(newCat)
            categoryLoad()
            dialog.close()
        }
            localStorage.setItem("todoData", JSON.stringify(todoLists))

    })

    dialog.showModal()

    dialog.addEventListener = function (event) {
        if (event.target === dialog) {
            dialog.close()
        }
    }

}

export function categoryLoad () { 
    document.body.innerHTML = ""
    const div = document.createElement("div")
    div.classList.add("listContent")

    const ul = document.createElement("ul")
    ul.classList.add("side")
    const newEntry = document.createElement("button")

    div.appendChild(ul)


    const divSide = document.createElement("div")
    divSide.classList.add("divSide")
        const newCategory = document.createElement("button")
        newCategory.classList.add("newEntry")
        newCategory.innerText = "New Category"
        divSide.appendChild(newCategory)
        newCategory.addEventListener("click", () => {
            newCategoryPage()
        })

    
    for (const category in todoLists) {



        const h1 = document.createElement("h1")
        h1.textContent = category.toLowerCase()
        divSide.appendChild(h1)


        
        h1.addEventListener("click", (e) => {

        newEntry.classList.add("newEntry")
        newEntry.textContent = "New Entry"
        newEntry.addEventListener("click", () => {
                newEntryPage (category)
            })
            div.appendChild(newEntry)
            
            ul.textContent = ""
            ul.appendChild(newEntry)
            const validTodos = todoLists[category].filter(todo => todo.title.trim() !== "")

                if (validTodos.length === 0) {
                    const li = document.createElement("li")
                    li.textContent = "Nothing listed here"
                    li.classList.add("nothingText")
                    ul.appendChild(newEntry)
                    ul.appendChild(li)
                    return
                } 
                validTodos.forEach((todo, index) => {
                const li = document.createElement("li")
                li.classList.add("todoEntry")
                const div = document.createElement('div')
                
                const titleSpan = document.createElement("span")
                titleSpan.textContent = todo.title
                titleSpan.classList.add("titleSpan")
            
                const dateSpan = document.createElement("span")
                dateSpan.textContent = todo.dueDate
                const button = document.createElement("button")
                button.textContent = "Edit"
                button.type = "button"
                button.classList.add("editButton")
                button.addEventListener("click", () => {
                    editScreen (todo, category)
                })



                const describeSpan = document.createElement("span")

                describeSpan.textContent = todo.description
                if (todo.checklist === true) {
                    titleSpan.classList.add("checked")
                }

                titleSpan.addEventListener("click", (e) => {
                    e.stopPropagation()
                    console.log(todoLists.checklist)
                    todo.checklist = !todo.checklist;
                    console.log(todoLists.checklist)
                    h1.click()
                })

                switch (todo.priority) {
                    case "very important":
                        li.classList.add("very-important");
                        break;
                    case "important": 
                        li.classList.add("important");
                        break;
                    case "not important":
                        li.classList.add("not-important");
                        break;
                }
                const deleteListing = document.createElement("div")
                deleteListing.classList.add("deleteListing")
                deleteListing.textContent = "X"
                deleteListing.addEventListener("click", (e) => {
                    e.stopPropagation()
                    todoLists[category].splice(index, 1)
                    h1.click()
                })

                const noteSpan = document.createElement("span")
                const noteContent = document.createElement("div")
                noteContent.textContent = todo.notes
                noteContent.classList.add("notes")
                noteSpan.appendChild(noteContent)
                noteSpan.classList.add("notesSpan")

                li.appendChild(titleSpan)
                li.appendChild(dateSpan)
                li.appendChild(button)
                li.appendChild(describeSpan)
                li.appendChild(deleteListing)
                li.appendChild(noteSpan)
                div.appendChild(li)
                ul.appendChild(div)
                ul.classList.add("listContent")
                
            })
        })


       
    }
    div.appendChild(divSide)
    div.appendChild(ul)
    document.body.appendChild(div)
}







addToList("Clean work penis", "Really well", "2025-08-25", "important", "None", "work")
addToList("Buy school books", "Go to Powells", "2025-07-30", "not important", "Ehehehe", "school")
addToList("Buy cat food", "The good stuff", "2025-07-30", "important", "Ahaha")
addToList("Buy dog food", "The bad stuff", "2025-07-30", "very important", "loremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremlorem", false, null)
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "school")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "school")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-07-30", "important", "None", "work")
addToList("Clean work penis", "Really well", "2025-12-4", "important", "None", "work")
addToList("Clean work", "Really well", "2025-07-31", "important", "None", "thing 2")

console.log(todoLists["default"])
console.log(todoLists["work"])
console.log(todoLists["school"])








function listRefresh () {
    div.textContent = "Testing grounds"
    body.appendChild(div)

}




function gogogo() {
    loadFromLocalStorage()
    listRefresh()
    mainPageLoad()
    categoryLoad()
    console.log(JSON.stringify(todoLists));

}

gogogo()

//Then set up editing and display full notes

//set up button for new categories and todos
//set up edit button
//Fix CSS to look better
//Fix grid and/or flexbox 
//Title H1 set
