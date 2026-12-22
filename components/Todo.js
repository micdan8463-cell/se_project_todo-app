class Todo {
  constructor(data, selector) {
    this._data = data;
    this._templateElement = document.queryselector(selector);
  }

  _setEventListeners() {
    const _todoCheckboxEl = this._todoElement.querySelector(".todo__completed");
    _todoCheckboxEl.addEventListener("change", () => {
      this._data.completed = _todoCheckboxEl.checked;
    });
  }

  _generateCheckboxEl() {
    const _todoCheckboxEl = this._todoElement.querySelector(".todo__completed");
    const _todoLabel = this._todoElement.querySelector(".todo__label");
    todoCheckboxEl.checked = this._data.completed;
    todoCheckboxEl.id = `todo-${this._data.id}`;
    todoLabel.setAttribute("for", `todo-${this._data.id}`);
  }

  getView() {
    this._todoElement = this._templateElement.content
      .querySelector(".todo")
      .cloneNode(true);
    const todoNameEl = this._todoElement.querySelector(".todo__name");
    const todoDate = this._todoElement.querySelector(".todo__date");
    const todoDeleteBtn = this._todoElement.querySelector(".todo__delete-btn");

    todoNameEl.textContent = this._data.name;
    //implement date logic here

    this._generateCheckboxEl;
    this._setEventListeners();

    return this._todoElement;
  }
}

export default Todo;
