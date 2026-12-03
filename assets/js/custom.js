console.log('hello world');
const form = document.getElementById("kontaktoForma");
const feedBack = document.getElementById("feedBack");
const errorlog = document.getElementById("error");
const skillTable = document.getElementById("moduleSkills");
const progressTable = document.getElementById("progressTable");

const submitButton = document.getElementById("submit");
const firstname = document.getElementById("name");
const surname = document.getElementById("surname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const adress = document.getElementById("adress");
const eval1 = document.getElementById("eval1");
const eval2 = document.getElementById("eval2");
const eval3 = document.getElementById("eval3");

let skills;
if ("skillData" in sessionStorage){
    skills = JSON.parse(sessionStorage.getItem("skillData"));
}
else{
    sessionStorage.clear();
    skills = [
    {name:"Kvantinė mechanika", xp:80, state: 1},
    {name:"Lustų projektavimas", xp:70, state: 1},
    {name:"Ką reiškia būti žmogumi", xp:0, state: 2},
    {name:"PCB projektavimas", xp:60, state: 3},
    {name:"MatLab", xp:60, state: 3},
    {name:"Realtime programų dizainas", xp:40, state: 3}
    ];
}

const total = {totalxp:0, totalSkills:0, completedSkills:0}


//skill lentele
let skillRow = skillTable.insertRow();
let header1 = skillRow.insertCell(0);
let header2 = skillRow.insertCell(1);
let header3 = skillRow.insertCell(2);

//progress lentele
let progressRow1 = progressTable.insertRow();
let pcell10 = progressRow1.insertCell(0);
let pcell11 = progressRow1.insertCell(1);
let pcell12 = progressRow1.insertCell(2);
let progressRow2 = progressTable.insertRow();
let pcell20 = progressRow2.insertCell(0);
pcell20.colSpan = 3;
let progressRow3 = progressTable.insertRow();
let pcell30 = progressRow3.insertCell(0);
let pcell31 = progressRow3.insertCell(1);
let pcell32 = progressRow3.insertCell(2);

dataUpdate();

function dataUpdate(){
    header1.innerHTML = "<h4>Planuojama</h4>";
    header2.innerHTML = "<h4>Mokomasi</h4>";
    header3.innerHTML = "<h4>Atlikta</h4>";

    total.totalxp = 0;
    total.totalSkills = skills.length;
    total.completedSkills = 0;

    for (let i=0; i<skills.length; i++){
        if (skills[i].state==1){
            header1 = kanbanFormat(header1, skills[i], i);
        }
        if (skills[i].state==2){
            header2 = kanbanFormat(header2, skills[i], i);
        }
        if (skills[i].state==3){
            header3 = kanbanFormat(header3, skills[i], i);
            total.totalxp += skills[i].xp;
            total.completedSkills++;
        }
    }

    progressUpdate(total);
    sessionStorage.setItem("skillData", JSON.stringify(skills));
}

function kanbanFormat(head, entry, i){
    let arg = "(" + String(i) + ",this.value)"
    let tarp = "<h6 id=" + i + "state>" + entry.name + "</h6>" + "<p>xp:" + entry.xp + "</p>" 
        + "<input type=range min=1 max=3 value=" + entry.state + " onchange=stateUpdate" 
        + arg + ">";
    head.innerHTML += "<section>" + tarp + "</section>";
    return head;
}

function progressUpdate(totalTemp){
    pcell10.innerHTML = "<h6>Bendras xp:</h6><p>" + totalTemp.totalxp + "</p>";
    pcell11.innerHTML = "<h6>Lygis:</h6>";
    pcell12.innerHTML = "<h6>Rangas:</h6>";
    pcell20.innerHTML = "<label>Iki kito lygio:</label>";

    if (totalTemp.totalxp > 299){
        pcell11.innerHTML += "<p>4</p>";
        pcell12.innerHTML += "<p>Profesionalas</p>";
        pcell20.innerHTML += "<p>Pasiektas maksimalus lygis<p>";
    }
    else if (totalTemp.totalxp > 149){
        pcell11.innerHTML += "<p>3</p>";
        pcell12.innerHTML += "<p>Specialistas</p>";
        pcell20.innerHTML += "<progress value=" + Number(totalTemp.totalxp-150) + " max=" + 150 + "></progress>";
    }
    else if (totalTemp.totalxp > 49){
        pcell11.innerHTML += "<p>2</p>";
        pcell12.innerHTML += "<p>Praktikantas</p>";
        pcell20.innerHTML += "<progress value=" + Number(totalTemp.totalxp-50) + " max=" + 100 + "></progress>";
    }
    else if (totalTemp.totalxp >= 0){
        pcell11.innerHTML += "<p>1</p>";
        pcell12.innerHTML += "<p>Pradedantysis</p>";
        pcell20.innerHTML += "<progress value=" + totalTemp.totalxp + " max=" + 50 + "></progress>";
    }
    else{
        pcell11.innerHTML += "<p>nėra:</p>";
        pcell12.innerHTML += "<p>nėra:</p>";
        pcell20.innerHTML += "<progress value=" + 0 + " max=" + 100 + "></progress>";
    }
    
    pcell30.innerHTML = "<p>Igudžiai: " + totalTemp.totalSkills + "</p>";
    pcell31.innerHTML = "<p>Atlikta: " + totalTemp.completedSkills + "</p>";
    let percent = Number(totalTemp.completedSkills/totalTemp.totalSkills*100)
    if (percent%1 == 0){pcell32.innerHTML = "<p>Igudžiai: " + percent + "%</p>";}
    else{pcell32.innerHTML = "<p>Igudžiai: " + percent.toFixed(2) + "%</p>";}
}

function stateUpdate(i, newState){
    skills[i].state = newState;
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