const input = document.querySelector("#todo-text-input")
const addButton = document.querySelector("#todo-add-btn")
const container = document.querySelector("#todo-container")

const todos = JSON.parse(localStorage.getItem('todos')) || []

const saveTodos = ((key = 'todos') => {
    localStorage.setItem(key, JSON.stringify(todos))
})

const createElement = ((tagName, textContent, className) => {
    const element = document.createElement(tagName)
    element.textContent = textContent
    element.classList.add(className)
    return element
})

const render = (() => {
    container.innerHTML = ''

    if (!todos.length) {
        const emptyState = createElement('div', 'No tasks yet. Add your first one and start strong.', 'empty-state')
        container.append(emptyState)
        return
    }

    todos.forEach((todo, index) => {
        const todoCard = document.createElement('div')
        todoCard.classList.add('todo-card')

        const div = createElement('div', todo, 'todo-div')
        const deleteButton = createElement('button', 'x', 'delete-button')
        deleteButton.setAttribute('aria-label', `Delete task: ${todo}`)

        deleteButton.addEventListener('click', () => {
            todos.splice(index, 1)
            saveTodos()
            render()
        })
        
        todoCard.append(div, deleteButton)
        container.append(todoCard)
    })
})

addButton.addEventListener("click" , () => {
    const inputContent = input.value.trim()

    if (inputContent) {
        todos.push(inputContent)
        input.value = ''
        saveTodos()
        render()
    }
})

render()
