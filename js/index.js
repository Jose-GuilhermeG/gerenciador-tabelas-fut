const addTeamForm = document.getElementById("addTeamForm");
const addTeamModal = document.getElementById("addTeamModal");
const addTeamButton = document.getElementById("addTeamButton");
const addMatchModal = document.getElementById("addMatchModal");
const AddMatchLink = document.getElementById("AddMatchLink");
const addMatchForm = document.getElementById("addMatchForm");
const team1SelectElement = document.getElementById("selectTeam1")
const team2SelectElement = document.getElementById("selectTeam2")
const addMatchButton = document.getElementById("addMatchButton");
const errElement = document.getElementById("Err");
const resultCard = document.getElementById("cardResult");
const content = document.getElementById("content");
const table = document.getElementById("table");
const tableBody = document.getElementById("tableBody")
const matchStatusText = document.getElementById("matchStatusText");
const matchRemainingText = document.getElementById("matchRemainingText");

const WIN = "win";
const LOSER = "loser";
const EMPATE = "empate";

const teams = []
const match = {

}
let quantityMatch = 0

const showAddTeamForm = ()=> addTeamModal.classList.replace("hidden" , "block");
const hiddenAddTeamForm = () => addTeamModal.classList.replace("block","hidden");
const showAddMatchForm = () => addMatchModal.classList.replace("hidden","block");
const hiddenAddMatchForm = () => addMatchModal.classList.replace("block","hidden");
const checkResult = ()=> {
    const teamsQuantity = teams.length
    return quantityMatch == teamsQuantity * (teamsQuantity - 1) / 2
}
const showErr = (errMessage)=>{
    errElement.classList.replace("hidden","block")
    const errMessageElement = document.getElementById("errMessage");
    errMessageElement.textContent = errMessage
    setTimeout(()=>errElement.classList.replace("block","hidden"),1500)
}
const showResult = () => {
    const teamsQuantity = teams.length;
    
    if (teamsQuantity < 4) {
        matchStatusText.textContent = "Partidas: 0";
        matchRemainingText.textContent = "É necessário que haja no mínimo 4 times.";
        return;
    }

    const totalMatchesNeeded = (teamsQuantity * (teamsQuantity - 1)) / 2;
    const missingMatches = totalMatchesNeeded - quantityMatch;

    matchStatusText.textContent = `Partidas: ${quantityMatch} / ${totalMatchesNeeded}`;

    if (missingMatches > 0) {
        matchRemainingText.textContent = `Faltam ${missingMatches} partida(s) para liberar o resultado geral.`;
        
        resultCard.classList.replace("bg-card", "bg-gray-200");
        resultCard.classList.replace("cursor-pointer", "cursor-not-allowed");
    } else {
        matchRemainingText.textContent = "Todas as partidas foram realizadas! Clique no próximo card para ver a tabela.";
        
        resultCard.classList.replace("bg-gray-200", "bg-card");
        resultCard.classList.replace("cursor-not-allowed", "cursor-pointer");
    }
};

const validateTeam = (team)=>{
    if(!team.trim().length){
        showErr("O nome do time não pode estar vazio")
        return false
    }
    
    if(teams.includes(team)){
        showErr("Um time com esse nome já existe");
        return false
    }

    return true
}


const defineTeamsOptions = ()=> teams.map((children) => {
    const option = document.createElement("option");
    option.value = children;
    option.textContent = children;
    return option;
});

const showAddMatchLink = ()=>{
    if(teams.length >= 4  && teams.length % 2 == 0){ 
        AddMatchLink.classList.replace("hidden","block")
        setTeamChoices(team1SelectElement)
        setTeamChoices(team2SelectElement)
        setTeamsInMatch()
    }else AddMatchLink.classList.replace("block","hidden")
};

const setOpponents = (key , opponent)=>{
    const opponents = match[key].opponents
    if(!opponents.includes(opponent))opponents.push(opponent)
}

const setGols = (key , value)=>{
    const element = match[key]
    element.gols += value
}

const setPoints = (key , type)=>{
    const team = match[key]
    switch(type){
        case WIN:
            team.points += 5;
            break;
        case EMPATE:
            team.points += 1;
    }
}

const validateMatch = (team1 , team2 , gols1 , gols2)=>{
    if(team1 == team2){
        showErr("Não é possivel colocar um time contra si mesmo")
        return false
    }
    
    if(match[team1].opponents.includes(team2)){
        showErr("Não é possivel colocar um partidas repetidas")
        return false
    }

    if (gols1 < 0 || gols2 < 0){
        showErr("Não é possivel realizar gols negativos")
        return false
    }

    return true

}

const addMatch = (e) =>{
    e.preventDefault();

    const team1 = addMatchForm.selectTeam1.value
    const golsTeam1 = Number(addMatchForm.golsQuantity1.value)
    const golsTeam2 = Number(addMatchForm.golsQuantity2.value)
    const team2 = addMatchForm.selectTeam2.value
    const isMatchValid = validateMatch(team1 , team2 , golsTeam1 , golsTeam2)

    if (!isMatchValid) return;

    setOpponents(team1 , team2)
    setGols(team1 , golsTeam1)
    setOpponents(team2 , team1)
    setGols(team2 , golsTeam2)
    if (golsTeam1 > golsTeam2) setPoints(team1,WIN);
    if (golsTeam2 > golsTeam1) setPoints(team2 , WIN);
    if(golsTeam1 == golsTeam2){
        setPoints(team1 , EMPATE);
        setPoints(team2 , EMPATE);
    }

    quantityMatch+=1
    showResult()
    console.log(match)

}

const setTeamsInMatch = ()=>{
    teams.forEach(teamName => {
        if(!Object.keys(match).includes(teamName)) match[teamName] = {
        opponents : [],
        gols : 0,
        points : 0,
    }
    })
}

const setTeamChoices = (element) => {
    const options = defineTeamsOptions()
    element.replaceChildren(...options);
};


const addTeam = (e) =>{
    e.preventDefault()
    const teamName = addTeamForm.teamName.value
    if(validateTeam(teamName)){
        const teamsQuantity = document.getElementById("teamsQuantity")
        teams.push(teamName)
        teamsQuantity.textContent = `Quantidade de times:${teams.length}`
        addTeamForm.teamName.value = ""
        showAddMatchLink()
        addTeamForm.teamName.focus()
        showResult()
    }
}

const createTable = (position , teamName , points , gols)=>{
    const tr = document.createElement("tr")

    const tdId = document.createElement("td");
    tdId.textContent = position;

    const tdName = document.createElement("td");
    tdName.textContent = teamName;

    const tdValue = document.createElement("td");
    tdValue.textContent = points;

    const tdQuantity = document.createElement("td");
    tdQuantity.textContent = gols;

    tr.append(tdId, tdName, tdValue, tdQuantity);

    return tr;
}

const showMain = ()=>{
    content.classList.replace("hidden","block")
    table.classList.replace("block","hidden")
    
}

const getTeamNameWithPoints = ()=>{
    return teams.map(element => { 
    return { name: element, points: match[element].points, gols: match[element].gols }
});
}

const getOrderTeams = ()=>{
    return getTeamNameWithPoints().sort((one , second)=>second.points - one.points)
}

const showTable = () => {
    if (teams.length >= 4 && checkResult()) { 
        content.classList.replace("block", "hidden");

        tableBody.innerHTML = "";

        const orderedTeams = getOrderTeams();
        const totalTeams = orderedTeams.length;

        orderedTeams.forEach((element, index) => {
            const position = index + 1;
            const teamName = element.name;
            const points = element.points;
            const gols = element.gols;

            const tr = createTable(position, teamName, points, gols);

            if (index === 0) {
                tr.classList.add("bg-green-500/10", "font-bold");
            } else if (index >= totalTeams - 2) {
                tr.classList.add("bg-red-500/10");
            }

            tableBody.append(tr);
        });
        
        table.classList.replace("hidden", "block");
    }
};

addTeamButton.addEventListener("click",addTeam)
addMatchButton.addEventListener("click",addMatch)
addTeamForm.addEventListener("submit",addTeam)
addMatchForm.addEventListener("submit",addMatch)
resultCard.addEventListener("click",showTable)