<<<<<<< HEAD
const todo=[];
renderTodo();
function renderTodo(){
let todoHTML='';
for(let i=0;i<todo.length;i++){
    const todo1Obj=todo[i];
    const name=todo1Obj.name;
    const date=todo1Obj.date;
    const html=`
    <div>${name}</div>
    <div>${date}</div>
    <button onclick="
    todo.splice(${i},1);
    renderTodo();
    " class="delete-button">Delete</button>
    `;
    todoHTML+=html;
}
console.log(todoHTML);
document.querySelector('.js-todo-list').innerHTML=todoHTML;
}
function add(){
    const inE= document.querySelector('.js-name-input');
    const name=inE.value;
    const dateInput=document.querySelector('.js-date-input');
    const date=dateInput.value;
    todo.push({
        name,
        date
    });
    inE.value='';
    renderTodo();
=======
const todo=[];
renderTodo();
function renderTodo(){
let todoHTML='';
for(let i=0;i<todo.length;i++){
    const todo1Obj=todo[i];
    const name=todo1Obj.name;
    const date=todo1Obj.date;
    const html=`
    <div>${name}</div>
    <div>${date}</div>
    <button onclick="
    todo.splice(${i},1);
    renderTodo();
    " class="delete-button">Delete</button>
    `;
    todoHTML+=html;
}
console.log(todoHTML);
document.querySelector('.js-todo-list').innerHTML=todoHTML;
}
function add(){
    const inE= document.querySelector('.js-name-input');
    const name=inE.value;
    const dateInput=document.querySelector('.js-date-input');
    const date=dateInput.value;
    todo.push({
        name,
        date
    });
    inE.value='';
    renderTodo();
>>>>>>> 3aba8047c61667448010afc2aa40e134fbf00944
}