/*PLAYER DATA*/
let playerData = {
    coins: 0,
    unlockedDecks: [
        "starter"
    ]

};

/*CARD STATS AND INFO*/
const cards = {

    /*Starter*/
    ashito:{name:"Aoi Ashito", series:"Starter Deck", deck:"starter", image:"./images/starter/ashito.png", captain:3, vicecaptain:6, tank:4, duelist:4, support:7, traitor:4},
    baki:{name:"Baki Hanma", series:"Starter Deck", deck:"starter", image:"./images/starter/baki.png", captain:5, vicecaptain:6, tank:6, duelist:7, support:5, traitor:7},
    igris:{name:"Igris", series:"Starter Deck", deck:"starter", image:"./images/starter/igris.png", captain:6, vicecaptain:8, tank:7, duelist:9, support:7, traitor:8},
    inosuke:{name:"Inosuke", series:"Starter Deck", deck:"starter", image:"./images/starter/inosuke.png", captain:2, vicecaptain:5, tank:7, duelist:6, support:6, traitor:6},
    kazuyarag:{name:"Kazuya", series:"Starter Deck", deck:"starter", image:"./images/starter/kazuyarag.png", captain:1, vicecaptain:1, tank:1, duelist:1, support:1, traitor:1},
    mashle:{name:"Mash", series:"Starter Deck", deck:"starter", image:"./images/starter/mashle.png", captain:4, vicecaptain:5, tank:7, duelist:7, support:4, traitor:6},
    megumin:{name:"Megumin", series:"Starter Deck", deck:"starter", image:"./images/starter/megumin.png", captain:3, vicecaptain:4, tank:2, duelist:6, support:9, traitor:5},
    nagatoro:{name:"Nagatoro", series:"Starter Deck", deck:"starter", image:"./images/starter/nagatoro.png", captain:1, vicecaptain:1, tank:1, duelist:1, support:2, traitor:2},
    nishinoya:{name:"Nishinoya", series:"Starter Deck", deck:"starter", image:"./images/starter/nishinoya.png", captain:5, vicecaptain:6, tank:3, duelist:5, support:7, traitor:5},
    orhun:{name:"Orhun", series:"Starter Deck", deck:"starter", image:"./images/starter/orhun.png", captain:7, vicecaptain:8, tank:6, duelist:8, support:7, traitor:7},
    oven:{name:"Charlotte Oven", series:"Starter Deck", deck:"starter", image:"./images/starter/oven.png", captain:5, vicecaptain:6, tank:7, duelist:7, support:7, traitor:7},
    puripuriprisoner:{name:"Puri-Puri Prisoner", series:"Starter Deck", deck:"starter", image:"./images/starter/puripuriprisoner.png", captain:6, vicecaptain:7, tank:8, duelist:7, support:4, traitor:6},
    reigen:{name:"Reigen", series:"Starter Deck", deck:"starter", image:"./images/starter/reigen.png", captain:9, vicecaptain:7, tank:3, duelist:4, support:7, traitor:7},
    sakuragawa:{name:"Sakuragawa", series:"Starter Deck", deck:"starter", image:"./images/starter/sakuragawa.png", captain:4, vicecaptain:4, tank:7, duelist:5, support:5, traitor:5},
    sunraku:{name:"Sunraku", series:"Starter Deck", deck:"starter", image:"./images/starter/sunraku.png", captain:6, vicecaptain:6, tank:2, duelist:8, support:7, traitor:7},

    /*Jujutsu Kaisen*/
    akarinitta:{name:"Akari", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/akarinitta.png", captain:3, vicecaptain:3, tank:3, duelist:2, support:5, traitor:2},
    arata:{name:"Arata", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/arata.png", captain:1, vicecaptain:2, tank:2, duelist:2, support:4, traitor:3},
    gakuganji:{name:"Gakuganji", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/gakuganji.png", captain:6, vicecaptain:6, tank:5, duelist:5, support:6, traitor:5},
    gojo:{name:"Gojo", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/gojo.png", captain:9, vicecaptain:8, tank:8, duelist:9, support:8, traitor:9},
    hakari:{name:"Hakari", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/hakari.png", captain:8, vicecaptain:8, tank:9, duelist:7, support:7, traitor:8},
    ijichi:{name:"Ijichi", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/ijichi.png", captain:4, vicecaptain:4, tank:2, duelist:2, support:6, traitor:3},
    ino:{name:"Ino", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/ino.png", captain:5, vicecaptain:5, tank:4, duelist:7, support:7, traitor:6},
    inumaki:{name:"Inumaki", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/inumaki.png", captain:6, vicecaptain:6, tank:6, duelist:7, support:8, traitor:6},
    kamo:{name:"Kamo", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/kamo.png", captain:6, vicecaptain:6, tank:5, duelist:6, support:7, traitor:7},
    kirara:{name:"Kirara", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/kirara.png", captain:4, vicecaptain:5, tank:4, duelist:6, support:7, traitor:5},
    kusakabe:{name:"Kusakabe", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/kusakabe.png", captain:4, vicecaptain:3, tank:5, duelist:7, support:6, traitor:5},
    maizenin:{name:"Mai", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/maizenin.png", captain:3, vicecaptain:3, tank:3, duelist:5, support:5, traitor:4},
    maki:{name:"Maki", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/maki.png", captain:5, vicecaptain:6, tank:6, duelist:7, support:6, traitor:6},
    mechamaru:{name:"Mechamaru", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/mechamaru.png", captain:7, vicecaptain:5, tank:7, duelist:7, support:7, traitor:7},
    megumi:{name:"Megumi", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/megumi.png", captain:6, vicecaptain:6, tank:6, duelist:7, support:7, traitor:7},
    meimei:{name:"Mei Mei", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/meimei.png", captain:5, vicecaptain:5, tank:4, duelist:5, support:8, traitor:5},
    miwa:{name:"Miwa", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/miwa.png", captain:3, vicecaptain:4, tank:4, duelist:5, support:5, traitor:4},
    momojjk:{name:"Momo", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/momojjk.png", captain:3, vicecaptain:4, tank:3, duelist:3, support:6, traitor:3},
    nanami:{name:"Nanami", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/nanami.png", captain:8, vicecaptain:8, tank:6, duelist:8, support:7, traitor:7},
    naobito:{name:"Naobito", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/naobito.png", captain:6, vicecaptain:6, tank:6, duelist:7, support:5, traitor:7},
    nobara:{name:"Nobara", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/nobara.png", captain:6, vicecaptain:5, tank:5, duelist:7, support:8, traitor:7},
    panda:{name:"Panda", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/panda.png", captain:5, vicecaptain:5, tank:8, duelist:7, support:6, traitor:7},
    shoko:{name:"Shoko", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/shoko.png", captain:7, vicecaptain:7, tank:4, duelist:4, support:9, traitor:6},
    sukuna:{name:"Sukuna", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/Sukuna.png", captain:8, vicecaptain:8, tank:7, duelist:9, support:7, traitor:9},
    todo:{name:"Todo", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/todo.png", captain:7, vicecaptain:8, tank:7, duelist:8, support:8, traitor:7},
    toji:{name:"Toji", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/toji.png", captain:7, vicecaptain:8, tank:7, duelist:9, support:7, traitor:8},
    utahime:{name:"Utahime", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/utahime.png", captain:6, vicecaptain:6, tank:4, duelist:3, support:8, traitor:5},
    yaga:{name:"Principal Yaga", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/yaga.png", captain:7, vicecaptain:6, tank:6, duelist:7, support:7, traitor:6},
    yuji:{name:"Yuji", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/yuji.png", captain:6, vicecaptain:6, tank:8, duelist:7, support:5, traitor:6},
    yuki:{name:"Yuki", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/yuki.png", captain:7, vicecaptain:8, tank:7, duelist:9, support:7, traitor:8},
    yuta:{name:"Yuta", series:"Jujutsu Kaisen", deck:"jujutsukaisen", image:"./images/jujutsukaisen/yuta.png", captain:8, vicecaptain:8, tank:8, duelist:9, support:9, traitor:9},

};

function getDeckCards(deckID){

    // "Everything" deck = every card from unlocked decks
    if(deckID === "everycard"){
        return Object.keys(cards).filter(cardID => {
            return playerData.unlockedDecks.includes(cards[cardID].deck);
        });
    }

    // Normal deck
    return Object.keys(cards).filter(cardID => {
        return cards[cardID].deck === deckID;
    });
}

/*DECK INFO*/
const decks = {
    starter:{
        name:"Starter Deck",
        price:0,
        image:"./packs/starterdeck.png"
    },

    jujutsukaisen:{
        name:"Cursed Deck",
        price:150,
        image:"./packs/curseddeck.png"
    },

    everycard:{
        name:"Infinite Deck",
        price:1000,
        image:"./packs/infinitedeck.png"
    }
};

/*GAME STATE*/
let game = {
    mode:"",
    player1Deck:null,
    player2Deck:null,
    currentPlayer:1,
    currentCard:null,
    player1Board:{},
    player2Board:{},
    turn:1,
    player1Drawn:false,
    player2Drawn:false,
    matchActive:false,
    botTimer:null,
    drawing:false
};

/*PAGE SWITCHING*/
const pages={
    arena:
    document.getElementById("arenaPage"),
    shop:
    document.getElementById("shopPage"),
    settings:
    document.getElementById("settingsPage")
};

function showPage(page){
    Object.values(pages).forEach(section=>{
        section.classList.add("hidden");
    });
    pages[page].classList.remove("hidden");
}

document.getElementById("arenaBtn")
.onclick=()=>showPage("arena");

document.getElementById("shopBtn")
.onclick=()=>showPage("shop");

document.getElementById("settingsBtn")
.onclick=()=>showPage("settings");

/* SHOP SYSTEM */
function loadShop(){
    let container =
    document.getElementById("shopContainer");
    container.innerHTML="";
    document.getElementById("coinDisplay")
    .innerText=playerData.coins;
    Object.keys(decks).forEach(id=>{
        let deck=decks[id];
        let box=document.createElement("div");
        box.className="shopPack";
        let owned =

        playerData.unlockedDecks.includes(id);
        box.innerHTML = `
    <img src="${deck.image}" class="packImage" alt="${deck.name}">
    <h3>${deck.name}</h3>
    <p>
        ${owned ? "Unlocked" : deck.price + " Coins"}
    </p>
        <button class="${owned ? "ownedButton" : "buyButton"}">
    ${owned ? "Owned" : "Buy Deck"}
           </button>
    `;

        let button =
        box.querySelector("button");

        button.onclick=()=>{
            if(!owned){
                buyDeck(id);}
        };
        container.appendChild(box);
    });
}

function buyDeck(id){
    let deck=decks[id];

    if(playerData.unlockedDecks.includes(id)){
        return;
    }

    if(playerData.coins < deck.price){
        alert("Not enough coins!");
        return;
    }

    playerData.coins -= deck.price;
    playerData.unlockedDecks.push(id);
    saveGame();
    loadShop();
}

/* SAVE SYSTEM */
function saveGame(){
    // JSON saves only
}

function loadGame(){
    // JSON saves only
}

function resetGame(){
    playerData = {
        coins:0,
        unlockedDecks:[
            "starter"
        ]
    };
    loadShop();

}

document.getElementById("resetSave")
.onclick=resetGame;

loadShop();

console.log("Anime Draft Ready");

/* MATCH START SYSTEM */
document.getElementById("playBot")
.onclick=()=>openDeckPopup("bot");


document.getElementById("playPlayer")
.onclick=()=>openDeckPopup("player");

function openDeckPopup(mode){
    game.mode = mode;

    let popup =
    document.getElementById("deckPopup");

    let p1Select =
    document.getElementById("player1Deck");

    let p2Select =
    document.getElementById("player2Deck");

    p1Select.innerHTML="";
    p2Select.innerHTML="";

    playerData.unlockedDecks.forEach(deckID=>{

        let deck=decks[deckID];

        let option1 =
        document.createElement("option");

        option1.value=deckID;
        option1.textContent=deck.name;

        let option2 =

        option1.cloneNode(true);
        p1Select.appendChild(option1);
        p2Select.appendChild(option2);
    });

    if(mode==="bot"){
        p2Select.disabled=false;
    }
    else{
        p2Select.disabled=false;
    }
    popup.classList.remove("hidden");
}

/* START MATCH */
document.getElementById("startGame")
.onclick=startMatch;

function startMatch(){
    if(game.botTimer){
    clearTimeout(game.botTimer);
    game.botTimer=null;
    }

    game.player1Deck =
    document.getElementById("player1Deck").value;
    game.player2Deck =
    document.getElementById("player2Deck").value;
    game.currentPlayer=1;
    game.turn=1;
    game.player1Drawn=false;
    game.player2Drawn=false;
    game.player1Board={};
    game.player2Board={};
    game.currentCard=null;
    game.matchActive=true;

    document.getElementById("gameBoard")
    .classList.remove("hidden");

    clearBoard();

    document.getElementById("deckPopup")
    .classList.add("hidden");

    document.getElementById("drawButton")
    .disabled=false;

    updateTurnText();
}

function clearBoard(){

    document.querySelectorAll(".slot")
    .forEach(slot=>{
        let position = slot.dataset.position;
        let displayName = {
            captain:"CAPTAIN",
            tank:"TANK",
            support:"SUPPORT",
            vicecaptain:"VICE",
            duelist:"DUELIST",
            traitor:"TRAITOR"
        };
        slot.innerHTML = displayName[position];
        slot.classList.remove("filled");
    });

}

/*TURN SYSTEM*/
function updateTurnText(){
    let text =
    document.getElementById("turnText");
    text.innerText =
    game.currentPlayer === 1
    ?
    "Player 1's Turn"
    :
    "Player 2's Turn";
}

/*DRAW CARD*/
document.getElementById("drawButton")
.onclick=drawCard;

function drawCard(){
    if(!game.matchActive){
        return;
    }
    if(game.currentCard){
        return;
    }
    if(game.currentPlayer===1 && game.drawing){
        return;
    }
    if(game.currentPlayer===1){
        if(game.player1Drawn){
            return;
        }
        game.player1Drawn=true;
    } 
    else {
        if(game.player2Drawn){
            return;
        }
        game.player2Drawn=true;
    }

    let deckID =
        game.currentPlayer===1
        ? game.player1Deck
        : game.player2Deck;

    let deckCards = getDeckCards(deckID);

    let randomCardID =
    deckCards[
        Math.floor(
            Math.random() * deckCards.length
        )
    ];

    if(!cards[randomCardID]){
        console.error("Missing card:", randomCardID);
        return;
    }

    game.currentCard =
        cards[randomCardID];

    showCard(game.currentCard);

    if(game.currentPlayer===1){
    document.getElementById("drawButton")
    .disabled=true;
}

return true;
}

/*DISPLAY CURRENT CARD*/
function showCard(card){
    let image =
    document.getElementById("cardImage");

    let name =
    document.getElementById("cardName");
    image.src =
    card.image || "";
    name.innerHTML =

    `
    ${card.name}
    <br>
    <small>
    Choose a position
    </small>
    `;

}

/*POSITION PLACEMENT*/
document.querySelectorAll(".slot")
.forEach(slot=>{
    slot.onclick=function(){
        if(!game.currentCard){
            return;
        }
        if(game.mode==="bot" && game.currentPlayer===2){
            return;
        }
        let position = this.dataset.position;
        placeCard(position);
    };
});

function placeCard(position){
    if(!game.currentCard){
        return false;
    }
    if(!game.matchActive){
        return false;
    }
    if(game.currentPlayer === 1 && game.player1Board[position]){
        return false;
    }
    if(game.currentPlayer === 2 && game.player2Board[position]){
        return false;
    }

    let card =
    game.currentCard;

    if(game.currentPlayer===1){
    game.player1Board[position]=card;
    displayPlacedCard(
        "p1",
        position,
        card
    );
    game.player1Drawn=false;
    game.currentPlayer=2;

    }
   else{
    game.player2Board[position]=card;
    displayPlacedCard(
        "p2",
        position,
        card
    );
    game.player2Drawn=false;
    game.currentPlayer=1;
    game.turn++;
}
    game.currentCard=null;
    game.drawing=false;
    document.getElementById("drawButton")
    .disabled=false;

    clearCurrentCard();
    updateTurnText();
    checkTurn();
    return true;
}

/*DISPLAY PLACED CARD*/
function displayPlacedCard(player,position,card){
    let id = player + position;
    if(position==="vicecaptain"){
        id = player + "vice";
    }
    let slot = document.getElementById(id);

    slot.innerHTML = `
        <img src="${card.image}" class="slotImage">

        <div class="slotInfo">
            <strong>${card.name}</strong>
            <small>
                ${card[position]}/10
            </small>
        </div>
    `;

    slot.classList.add("filled");
}

function clearCurrentCard(){

    document.getElementById("cardImage")
    .src="";
    document.getElementById("cardName")
    .innerText="Draw a Card";
}

/*BOT TURN*/
function checkTurn(){
    if(
        game.mode==="bot" &&
        game.currentPlayer===2 &&
        game.matchActive
    ){
        if(game.botTimer){
            clearTimeout(game.botTimer);
        }
        game.drawing = true;
      document.getElementById("drawButton")
      .disabled = true;

      game.botTimer=setTimeout(()=>{
      botTurn();
     },1000);
    }
}

function botTurn(){
    if(!game.matchActive || game.currentPlayer !== 2){
        return;
    }

    let drawn = drawCard();
    if(!drawn){
        return;
    }

    let positions=[
        "captain",
        "vicecaptain",
        "tank",
        "duelist",
        "support",
        "traitor"
    ];

    let available =
        positions.filter(pos=>{
            return !game.player2Board[pos];
        });

    if(available.length===0){
        return;
    }

    let choice =
        available[
            Math.floor(Math.random()*available.length)
        ];
    game.botTimer=setTimeout(()=>{
        if(
            game.matchActive &&
            game.currentPlayer===2 &&
            game.currentCard
        ){
            placeCard(choice);
            game.drawing = false;
        }
    },800);
}

/* MATCH END CHECK */
function checkMatchEnd(){


    let positions=[

        "captain",
        "vicecaptain",
        "tank",
        "duelist",
        "support",
        "traitor"

    ];



    let complete = positions.every(pos=>{


        return game.player1Board[pos] &&
               game.player2Board[pos];


    });



    if(complete){


        finishMatch();


    }


}

/* UPDATE PLACE CARD FUNCTION */
let oldPlaceCard = placeCard;

placeCard = function(position){

    let placed = oldPlaceCard(position);

    if(placed){
        checkMatchEnd();
    }
};


/* TRAITOR SWAP */
function swapTraitors(){



    let temp =
    game.player1Board.traitor;



    game.player1Board.traitor =
    game.player2Board.traitor;



    game.player2Board.traitor =
    temp;



}





/*..........*/
/* SCORE MATCH */
/*..........*/


function finishMatch(){
    game.matchActive=false;
    if(game.botTimer){
        clearTimeout(game.botTimer);
        game.botTimer=null;
    }
    document.getElementById("drawButton")
    .disabled=true;

    swapTraitors();

    let positions=[
        "captain",
        "vicecaptain",
        "tank",
        "duelist",
        "support",
        "traitor"
    ];

    let player1Score=0;
    let player2Score=0;

    let results =
    document.getElementById("results");

    results.innerHTML="";


    positions.forEach(position=>{

        let card1 =
        game.player1Board[position];

        let card2 =
        game.player2Board[position];


        let score1 =
        card1[position];

        let score2 =
        card2[position];


        let winner;


        if(score1 > score2){

            player1Score++;
            winner="Player 1";

        }

        else if(score2 > score1){

            player2Score++;
            winner="Player 2";

        }

        else{

            winner="Tie";

        }


        results.innerHTML +=
        `
        <p>
        <b>${position}</b>
        <br>
        ${card1.name}
        (${score1})
        VS
        ${card2.name}
        (${score2})
        <br>
        Winner:
        ${winner}
        </p>
        `;

    });


    // Winner images
    document.getElementById("p1WinnerImage").src =
    game.player1Board.captain.image;

    document.getElementById("p2WinnerImage").src =
    game.player2Board.captain.image;



    let winnerText =
    document.getElementById("winnerText");


    let p1Side =
    document.getElementById("p1WinnerSide");

    let p2Side =
    document.getElementById("p2WinnerSide");


    // Reset borders
    p1Side.classList.remove("winner","loser");
    p2Side.classList.remove("winner","loser");

   if(player1Score > player2Score){

    winnerText.innerText =
    "Player 1 Wins!";

    p1Side.classList.add("winner");
    p2Side.classList.add("loser");
    
    giveCoins();

}

else if(player2Score > player1Score){

    winnerText.innerText =
    "Player 2 Wins!";

    p2Side.classList.add("winner");
    p1Side.classList.add("loser");

}

else{

    winnerText.innerText =
    "Draw!";

}

    document.getElementById("resultPopup")
    .classList.remove("hidden");

}

/*COINS AFTER MATCH*/
function giveCoins(){

    if(game.mode==="bot"){
        playerData.coins += 20;
    }


    else{
        playerData.coins += 10;
    }

    saveGame();
    loadShop();

}

/*CLOSE RESULTS*/
document.getElementById("closeResults")
.onclick=function(){

    document.getElementById("resultPopup")
    .classList.add("hidden");

    game.mode="";
    game.player1Board={};
    game.player2Board={};
    game.currentCard=null;
    game.player1Drawn=false;
    game.player2Drawn=false;
    game.matchActive=false;
    game.drawing = false;

    if(game.botTimer){
        clearTimeout(game.botTimer);
        game.botTimer=null;
    }

    clearBoard();

    document.getElementById("gameBoard")
    .classList.add("hidden");

    document.getElementById("cardImage")
    .src="";

    document.getElementById("cardName")
    .innerText="Draw a Card";

    document.getElementById("turnText")
    .innerText="Player 1's Turn";
};

/*..........*/
/* SETTINGS EXPORT */
/*..........*/


document.getElementById("exportSave")
.onclick=function(){



    let data =
    JSON.stringify(
        playerData,
        null,
        2
    );



    let blob =
    new Blob(
        [data],
        {
            type:"application/json"
        }
    );



    let link =
    document.createElement("a");


    link.href =
    URL.createObjectURL(blob);

    link.download =
    "AnimeDraftSave.json";
    link.click();
};

/*SETTINGS IMPORT*/
document.getElementById("importSave")
.onclick=function(){
    document.getElementById("importFile")
    .click();
};

document.getElementById("importFile")
.onchange=function(event){

    let file =
    event.target.files[0];

    if(!file){
        return;
    }

    let reader =
    new FileReader();

    reader.onload=function(){

        playerData =
        JSON.parse(reader.result);

        saveGame();
        loadShop();
        alert(
        "Save imported!"
        );
    };
    reader.readAsText(file);
};