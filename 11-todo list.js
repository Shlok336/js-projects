const todolist=[{
    name: 'eat',
    DueDate:'2025-02-19'
},{
    name: 'sleep',
    DueDate: '2025-02-20'
}    ];
rendertodolist();
function rendertodolist(){
     let todolisthtml='';
    for(let i=0;i<todolist.length;i++){
        const todoObject = todolist[i];
        const name = todoObject.name;
        const DueDate = todoObject.DueDate;
        const html=`
            <div>${name}</div>
            <div> ${DueDate}</div>
            <button onclick="todolist.splice(${i},1);
            rendertodolist();"
            class="js-delete-button">Delete</button>
        `;
        todolisthtml+=html;

    }
    document.querySelector('.js-todo-list').innerHTML=todolisthtml;
    }
function addtodo(){
    const inputElement=document.querySelector('.js-name-input');
    const name=inputElement.value;
    const dateInput=document.querySelector('.js-date-input');
    const DueDate = dateInput.value;
    todolist.push({
        name,
        DueDate
    });
    console.log(todolist);
    inputElement.value='';
    rendertodolist();
}

