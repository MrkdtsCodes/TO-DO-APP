
function getitem() {
    const storedTodos = localStorage.getItem("Todo"); // 1. Kunin ang string
    if (storedTodos) {
        return JSON.parse(storedTodos); // 2. Kung may laman, gawing Array at ibalik
    } else {
        return []; // 3. Kung wala, magbalik ng empty array
    }
}

let todo = getitem() // declare tayo ng array paradiyan ilalagay ang mga task

const btn = document.getElementById("submitbttn");
const input = document.getElementById("inputbox");

function renderUI(){

    const Todo_list_container = document.getElementById("Todo_list"); //kinuha natin yung container

    Todo_list_container.innerHTML = ""; //inaalis laman ng div

    todo.forEach((task) =>{

        const createlist = document.createElement("li");
        createlist.classList.add('createlist');



        const leftDiv = document.createElement('div');
        leftDiv.classList.add('left-section');
        
        const createCheckbox = document.createElement("input");
        createCheckbox.type = 'checkbox';
        createCheckbox.checked = task.isDone; // para makita na may check ang check box

        const tasktext = document.createElement('span');
        tasktext.innerHTML = task.text;

        leftDiv.append(createCheckbox, tasktext); //pinag sama natin sa left side yung dalwa


        const rightDiv =  document.createElement('div');
        rightDiv.classList.add('right-section'); // nalagay tayo ng class para ma style natin

        const svgicon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D04848" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;

        const delbtn = document.createElement("button");
        delbtn.innerHTML = svgicon;

        rightDiv.append(delbtn);
        


        createCheckbox.addEventListener("change", event =>{
            console.log(task.id)
            
            task.isDone = !task.isDone;  //diba task is done is false naka declare sa baba sa object mo
            // ginagawa niyang true ang false at gingawa niyang false ang true
           renderUI()

        })

        if(task.isDone === true){
            createlist.style.textDecoration = ("line-through");
            createlist.style.color = ("Gray");
        }

        delbtn.addEventListener("click", event => {
                // Filter method: Ibabalik lahat ng task na HINDI kapareho ng ID ng binubura mo
                todo = todo.filter(t => t.id !== task.id);
                
                saveinlocalstorage(); // Save ulit para mabura din sa storage
                renderUI(); // Refresh ang display
            })

        console.log("isDone Status is:" + task.isDone);


        createlist.append(leftDiv, rightDiv);
        Todo_list_container.append(createlist);

        
    })    
}


//event listener
btn.addEventListener('click', event =>{

    let inputVal = input.value;//kinukuha natin yung value ng input

    if(inputVal === ""){
        console.log("walang laman");
        return
    }


   

    
    const TodoItem = {  ///ginawa antin siyang objcet
        id: Date.now(),
        text: inputVal,
        isDone: false // palitan mo ng true automatik mag chechecked siiya 
    }

    localStorage.setItem("myValue", TodoItem);
    const cat = localStorage.getItem("myValue");

    todo.push(TodoItem); //ipupush natin sa array natin yung user input

    console.log(todo);

    renderUI()//dito tayo mag didisplay
    saveinlocalstorage();

    input.value = ''; //alisin yung laman sa loob ng input
})

function saveinlocalstorage(){
     const todosJson = JSON.stringify(todo)
     localStorage.setItem("Todo", todosJson);
}

renderUI();