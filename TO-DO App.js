
let todoList = [];


const btn = document.getElementById("submitbttn");
const input = document.getElementById("inputbox");


 // kinuha natin yung value




function showTask(){

    const containerlist = document.getElementById("Todo_list");

    containerlist.innerHTML="";


    todoList.forEach((task) =>{
        const display = document.createElement("li");
        // list muna  nag create para sa loob to icrerecarte yung left and right div

        //create muna ng left div na mag hohold sa check box at sa text
        const leftDiv = document.createElement('div');

        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.isDone; 


        const rightDiv = document.createElement('div');


        checkbox.addEventListener("change", event =>{ //ginagamit kapag nagbago yung value
            console.log(task.id);

            // task.isDone = checkbox.checked //pag yung cehckedbox naka check don na yon
            //solution ko
            if(task.isDone === false){
                task['isDone'] = true;
            }else{
                 task['isDone'] = false;
            }
            
            // //task.isDone = !task.isDone;
            // //solution ni chatgpt
            // // kung si task
            console.log("isDone Status is:" + task.isDone);
            showTask()      
        })
        

        if(task.isDone === false){
             display.style.textDecoration = "line-none";
             display.style.color = "red";
        }else{
            display.style.textDecoration = "line-through";
             display.style.color = "gray";
        }

        // checkbox.checked = task.isDone;

        // if (checkbox.checked) {
        //     display.style.textDecoration = "line-through";
        //     display.style.color = "gray";
        // }

       
        display.append(checkbox,task.text); ///pinagsama sam natin sila 
        containerlist.append(display);//dinisplay natin sa div 

    })
    //kunin yung value na ipapsa nung event natin
    //gumawa ng list na may checbox checkbox + the user task
    //idisplay sa mainboard;

    // const containerlist = document.getElementById("Todo_list");
    
    // const display = document.createElement("li");      //taga gawa ng list

    // const checkbox = document.createElement('input'); //taga gawa ng checkbox
    // checkbox.type = 'checkbox';                       //taga gawa ng checkbox
    // // checkbox.value = 'task'; // diko pa alam para  saan to
    // // checkbox.name = 'task';

    // // containerlist.append(checkbox , inputvalue);  


    // display.append(checkbox, inputvalue); // Put the text in the LI next to it
    // containerlist.append(display); // Put the whole LI in the main list;
}

btn.addEventListener('click', () =>{

    let getInput = input.value// kinukuha natin yung value ng input boxin

    const todoItem = {  // nilalagay natin sa as objects 
        id: Date.now(),
        text: getInput,
        isDone: false
    };

    if(getInput === ""){
        console.log("walang laman")
        alert("put something on it")
        return
    }

    //ipush natin ynug value sa array
    todoList.push(todoItem);


    showTask();
    
    input.value = '';

//     if(getInput === ""){
//         console.log("walang laman")
//         alert("put something on it")
//         return
//     }
//     showTask(getInput);//tinatawag na natin yung function na mag didisplay ng task natin

//    input.value = '';//talinis ng laman ng input pagka enter or submit
    
    
});

