console.log('hello world');
const form = document.getElementById("kontaktoForma");
const feedBack = document.getElementById("feedBack");
const errorlog = document.getElementById("error");
const table = document.getElementById("moduleSkills");

const submitButton = document.getElementById("submit");
const firstname = document.getElementById("name");
const surname = document.getElementById("surname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const adress = document.getElementById("adress");
const eval1 = document.getElementById("eval1");
const eval2 = document.getElementById("eval2");
const eval3 = document.getElementById("eval3");

const igudziai = [
    {name:"Kvantinė mechanika", xp:80, state: 1},
    {name:"Lustų projektavimas", xp:70, state: 1},
    {name:"Ką reiškia būti žmogumi", xp:0, state: 2},
    {name:"PCB projektavimas", xp:60, state: 3},
    {name:"MatLab", xp:60, state: 3},
    {name:"Realtime programų dizainas", xp:40, state: 3}
];

let row = table.insertRow();
let header1 = row.insertCell(0);
let header2 = row.insertCell(1);
let header3 = row.insertCell(2);
dataUpdate();

function dataUpdate(){
    header1.innerHTML = "<h4>Planuojama</h4>";
    header2.innerHTML = "<h4>Mokomasi</h4>";
    header3.innerHTML = "<h4>Atlikta</h4>";

    for (let i=0; i<igudziai.length; i++){
        if (igudziai[i].state==1){
            header1 = kanbanFormat(header1, igudziai[i], i);
        }
        if (igudziai[i].state==2){
            header2 = kanbanFormat(header2, igudziai[i], i);
        }
        if (igudziai[i].state==3){
            header3 = kanbanFormat(header3, igudziai[i], i);
        }
    }
}

function kanbanFormat(head, entry, i){
    let arg = "(" + String(i) + ",this.value)"
    let tarp = "<h6 id=" + i + "state>" + entry.name + "</h6>" + "<p>xp:" + entry.xp + "</p>" 
        + "<input type=range min=1 max=3 value=" + entry.state + " onchange=stateUpdate" 
        + arg + ">";
    head.innerHTML += "<section>" + tarp + "</section>";
    return head;
}

function stateUpdate(i, newState){
    igudziai[i].state = newState;
    dataUpdate();
}

form.addEventListener('input', () =>{
    let validation = true;
    errorlog.textContent = "";

    if (!/^[a-zA-ZąčęėįšųūĄČĘĖĮŠŲŪ]*$/.test(firstname.value)){
        errorlog.textContent += "Vardas turi būti sudarytas raidžių\r\n ";
        validation = false;
    }

    if (!/^[a-zA-ZąčęėįšųūĄČĘĖĮŠŲŪ]*$/.test(surname.value)){
        errorlog.textContent += "Pavardė turi būti sudaryta iš raidžių\r\n ";
        validation = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) && email.value!=''){
        errorlog.textContent += "Užtikrinkite pašto formatą: tekstas@tekstas.domenas\r\n";
        validation = false;
    }

    if (eval1.value<1 || eval1.value>10 || eval2.value<1 || eval2.value>10 || eval3.value<1 || eval3.value>10){
        errorlog.textContent += "Įvertinimai turi būti nuo 1 iki 10\r\n";
        validation = false;
    }

    if (phone.value.length>0 && phone.value.length < 14){
        errorlog.textContent += "Baikite rašyti telefono numerį\r\n";
        validation = false;
    }

    updateButton(validation);
})

form.addEventListener("submit", (event) => {
    event.preventDefault();
});

function submiting(){
    console.clear()
    const data = Object.fromEntries(new FormData(form));
    console.log(data)

    let vid = ((Number(data.eval1) + Number(data.eval2) + Number(data.eval3))/3).toFixed(2);

    feedBack.textContent = "Vardas: " + data.name;
    feedBack.textContent += "\r\nPavardė: " + data.surname;
    feedBack.textContent += "\r\nEl. Paštas: " + data.email;
    feedBack.textContent += "\r\nTel. Numeris: " + data.phone;
    feedBack.textContent += "\r\nVidurkis: " + String(vid);
}

function clearing(){
    firstname.value = "";
    surname.value = "";
    email.value = "";
    phone.value = "";
    adress.value = "";
    eval1.value = 1;
    eval2.value = 1;
    eval3.value = 1;
    feedBack.textContent = "";
    errorlog.textContent = "";
    submitButton.disabled = true;
}

function updateButton(validation){
    const nameValue = firstname.value.trim()
    const surnameValue = surname.value.trim()
    const emailValue = email.value.trim()
    const phoneValue = phone.value.trim()
    const adressValue = adress.value.trim()
    if (nameValue && surnameValue && emailValue && phoneValue && adressValue && validation){
        submitButton.disabled = false;
    }
    else{
        submitButton.disabled = true;
    }
}

function phoneFormat(input){
    input = input.replace(/\D/g, '').substring(0,12);
    let size = input.length;

    switch (size){
        case 1:
            input = "3";
            break;
        case 2:
            input = "37";
            break;
        case 3:
            input = "370";
            break;
        case 4:
            input = "3706";
            break;
    }

    if(size>0) {input = "+" + input;}
    if(size>3) {input = input.slice(0,4) + " " + input.slice(4,12);}
    if(size>6) {input = input.slice(0,8) + " " + input.slice(8,13);}
    return input;
}