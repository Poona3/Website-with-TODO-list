const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

let todos = JSON.parse(localStorage.getItem('todos')) || []

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos))
}

function renderTodos() {
  list.innerHTML = ''
  todos.forEach((todo, index) => {
    const item = document.createElement('li')
    item.className = todo.done ? 'done' : ''

    const text = document.createElement('span')
    text.textContent = todo.text
    text.addEventListener('click', () => toggleComplete(index))

    const remove = document.createElement('button')
    remove.textContent = 'Remove'
    remove.addEventListener('click', (e) => {
      e.stopPropagation()
      removeTodo(index)
    })

    item.appendChild(text)
    item.appendChild(remove)
    list.appendChild(item)
  })
}

function addTodo() {
  const text = input.value.trim()
  if (!text) return
  todos.push({ text, done: false })
  input.value = ''
  saveTodos()
  renderTodos()
}

function toggleComplete(index) {
  todos[index].done = !todos[index].done
  saveTodos()
  renderTodos()
}

function removeTodo(index) {
  todos.splice(index, 1)
  saveTodos()
  renderTodos()
}

addBtn.addEventListener('click', addTodo)
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo()
})

renderTodos()
