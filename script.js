import { html, render, useState } from "preact";
//import {paths} from "./paths.js";//TODO: make task E
//TODO: remove size from label
//
const paths = {
  "0": {name: "home", label: "Web Dev II Exam Review!", desc: "Choose your path and hone your skills!", done:false, size:"Choose your player!",
    paths: ['A', 'O', 'I']},
  "A": { name: "Spaceship", label: "Writing Preact", paths: ['D', 'X'], done: false, size: "big",
    desc:html`<div>Given the following HTML, rewrite it as a Preact component call App. Then refactor it by writing a logical Preact component that can be reused several times in App.
    Finally, rewrite the outermost section to use {children}. You do not need to include the import or render lines for Preact.</div>
    <pre>${`<section id="spaceships">
  <section class="spaceship">
    <label for="shipname0">Spaceship Name: Voyager</label>
    <input id="renameship0" type="text" />
  </section>
  <section class="spaceship">
    <label for="shipname1">Spaceship Name: Apollo</label>
    <input id="renameship1" type="text" />
  </section>
  <section class="spaceship">
    <label for="shipname2">Spaceship Name: Enterprise</label>
    <input id="renameship2" type="text" />
  </section>
</section>`}</pre>`},
  "B": {name: "concatAs", label: "Theory", paths: ['P', 'N'], done: false, size: "small",//E, N
    desc:html`<div>Which array loop function makes most sense to use in place of the loop here AND WHY?
    Rewrite concatAs to use that method</div>
    <pre>${`function concatAs(letters) {
  let As = "";
  for (let letter of letters) {
    if (letter === 'a' || letter === 'A'){
      As += letter;
    } 
  }
  return As;
}`}</pre>`},
  "C": {name: "addSmiley", label: "Dynamic JS", paths: ['J', 'G'], done: false, size: "small",
    desc:"Given a page with many sections all with the class 'notes',\
    write a function addSmiley that adds a smiley (':)') to the end of the text\
    of each notes section if it is under 100 characters."},
  "D": { name: "metroData", label: "Object Literals", paths: ['L', 'S'], done: false, size: "medium",
    desc:html`<div>Given the object literal below, write code that will:
    <ul>
      <li>print the average number of current passengers per car</li>
      <li>print the number of people who could get on the train</li>
      <li>update the current station to "Atwater"</li>
      <li>print the message "Alice is driving the green metro from Atwater station" using the object's values</li>
    </ul></div>
    <pre>${`const metroData = {
  line: "green",
  driver: "Alice",
  num_cars: 9,
  max_riders: 1104,
  curr_num_riders: 504
  current_station: "Lionel-Groulx"
}`}</pre>`},
  "F": {name: "numbers.js", label: "Modules", paths: ['M', 'P'], done: false, size: "big",
    desc:html`<div>Given the following code, write the contents of the module numbers.js.
      Read the code AND the comments to figure out what is required in the module.
      For each function and variable you implement in numbers.js, write a brief comment
      before it explaining what in the main code file told you how to implement it
      so that the main code file could work.</div>
      <pre>${`import {getFirstAndLast, addOnBothNums, replaceFirst} from './numbers.js'
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("numinput").addEventListener("input", e => {
    const num = e.target.value;
    const other_num = Math.random() * 10;
    //add num and other_num to the array called allNumbers in numbers
    addOnBothNums(num, other_num);
    if (getFirstAndLast() > other_num) {
      //replace the first value in allNumbers with other_num
      replaceFirst(other_num);
    }
  })
});`}</pre>`},
  "G": {name: "closureMath", label: "Closure", paths: ['B', 'F'], done: false, size: "medium",
    desc:html`<div> Read the following code and write the inner function so that the output of the three calls is:</div>
      <pre>"num is 3"
"num is 6"
"num is 9"</pre>
      <pre>${`function closureMath() {
  let num = 0;
  function doTheMath() {
    ______________________
    ______________________
    ______________________
  }
  return doTheMath;
}
let math = closureMath();
math();
math();
math();`}</pre>`},
  "H": {name: "Propagation", label: "Theory", paths: ['C', 'R'], done: false, size: "small",
    desc:"How does JavaScript handle a single user interaction that triggers multiple events?\
      How will the order of events be determined?\
      How can programmers determine the element on which each event is registered?"},
  "I": {name: "sibling", label: "Events Code Writing", paths: ['Q', 'S'], done: false, size: "medium",
    desc:html`<div>Given the following HTML and JavaScript, what would the value(s) of event.target and event.currentTarget be
      in order when the user clicks on:
      <ol><li>#output</li><li>the input in #wrapper1</li></ol>
    </div>
      <pre>${`<section id="container">
  <section id="main">
    <div class="wrapper" id='wrapper1'>
      Wrapper
      <input type="text" placeholder="some text" />
    </div>
    <section id="output">
      Clicked Element unknown
    </section>
    <div class="wrapper">
      Another Wrapper
      <input type="text" placeholder="some text" />
    </div>
  </section>
</section>
//script:
document.querySelector("#main")
  .addEventListener("click", outerClick);
document.querySelector("#wrapper1")
  .addEventListener("click", wrapperClick);
document.querySelector("#wrapper1 input")
  .addEventListener("click", innerClick);
document.querySelector("#output")
  .addEventListener("click", outputClick);
`}</pre>`},
  "J": {name: "CafeOrder", label: "Object Constructor", paths: ['U', 'K'], done: false, size: "medium",
    desc:html`<div>Implement an object constructor for an object called CafeOrder.
      CafeOrder takes 2 string arguments (drinkSize, and snack), and a Boolean argument (wantsCoffe).
      The constructor defines 4 variables: drinkSize, snack, wantsCoffee (all of which come from the arguments) and drinkName, which is initially the empty string.
      The constructor also has 2 functions:<ul>
        <li>setDrinkName: sets the value of drinkName to coffee or tea (depending on the value of wantsCoffee)</li>
        <li>getFullOrder: returns a string of the order. If drinkSize is "Large", drinkName is "coffee" and snack is "muffin", the function returns: "Large coffee and a muffin"</li>
      </ul>
      Using your CafeObject object constructor, make a new instance of the object with reasonable values for the arguments.
      Then set the value for the drink name and print the drink order to the console.</div>`},
  "K": {name: "getFirstCat", label: "Theory ", paths: ['O', 'T'], done: false, size: "small",
    desc:html`<div>Which array loop function makes most sense to use in place of the loop here AND WHY?
      Rewrite getFirstCat to use that method</div>
      <pre>${`function getFirstCat(animals) {
for (let animal of animals) {
  if (animal.split(" ").includes("cat")){
    return animal;
  } 
}
return false;
}`}</pre>`},
  "L": {name: "initStrings", label: "Closure", paths: ['I', 'R'], done: false, size: "medium",
    desc:html`<div>Read the following code and write function calls so that the last line of the output is:</div>
      <pre>message: Lions!Tigers!Bears!</pre>
      <pre>${`function initStrings(str) {
  let message = str + "!";
  function addToMessage(input) {
    message += input + "!";
    console.log('input: ' + input);
    console.log('message: ' + message);
  }
  return addToMessage;
}`}</pre>`},
  "M": {name: "highlightEmpty", label: "Dynamic JS", paths: ['H', 'L'], done: false, size: "small",
    desc:"Given a page with many text inputs all with the class 'text-input',\
     write a function called highlightEmpty that adds the class 'no-text' to any of those inputs\
    that have nothing typed in them."},
  "N": {name: "savedNames", label: "Browser Storage", paths: ['A', 'M'], done: false, size: "medium",
    desc:"Write code that gets the array of saved names from local storage (using the key 'savedNames').\
    Add each name in that list as a option to the select element with id 'allNames'.\
    Make sure to handle when no value has been saved and that the array is in the right format."},
  "O": {name: "FITB age-input", label: "Fill in the Blank", paths: ['B', 'F'], done: false, size: "small",
    desc:html`<pre>ageInput.addEventListener("input", e => {
  //add a line that puts the value of this input
  // into the section with the id "age-display"
  __________________________________________;
});</pre>`},
  "P": {name: "FITB parent click", label: "Fill in the Blank", paths: ['U', 'T'], done: false, size: "small",
    desc:html`<pre>${`parent.addEventListener("click", e => {
  //make the button that was clicked blue:
  _______________________.style.backgroundColor = "blue";
  //make the border on the parent red (wihtout using the variable parent):
  _______________________.style.borderColor = "red";
});`}</pre>`},
  "Q": {name: "FITB name-area", label: "Fill in the Blank", paths: ['G', 'J'], done: false, size: "small",
    desc:html`<div>Complete the line so that allNames gets a *live collection* of all the elements with the class "name-area"</div>
      <pre>${`const allNames = _______________________;`}</pre>`},
  "R": {name: "FITB fetch", label: "Fill In The Blank", paths: ['Q', 'O'], done: false, size: "medium",
    desc:html`<ol>
      <li>Fill in the fetch call. Fetch should use the pokemon api (https://pokeapi.co/api/v2)\
      to access the pokemon endpoint for the id currently selected in the allPokemon select dropdown
      </li>
      <li>Then in the 3 missing function calls to complete the standard fetch syntax</li> 
      <li>In the empty block: first set the variable images to the non-null sprites (using an array method)\
      then console the name of the pokemon + " is tall" if the height is over 15</li>
      </ol>
      <pre>${`let images = {};
allPokemon.addEventListener("input", e => {
  fetch(_____________________________)
    .___________________
        if( !resp.ok ) { 
            throw new Error("Not 2xx response", {cause: resp});
        }
        return resp.json();
    })
    .___________________
      _____________________________
      _____________________________
      _____________________________
      _____________________________
    })
    .___________________
        console.error(err);
    });`}</pre>`},
  "S": {name: "Components", label: "Theory", paths: ['V', 'B'], done: false, size: "small",
    desc: "What is a preact component? How does a programmer decide what to separate into its own component?"},
  "T": {name: "tictactoe", label: "Preact", paths: ['D', 'I'], done: false, size: "medium",//E, I
    desc:html`<div>Consider the below Preact code. Write the function handlePlay so that the 
    two state variables are updated appropriately. The array squares should have string values
    for non-empty squares (either "X" or "O") and currentMove should be the next symbol to play
    (either "X" or "O")</div><pre>${`function Square({ value, onSquareClick }) {
  return html\`
    <button class="square" onClick=\${onSquareClick}>\${value}</button>
  \`;
}
    
function App() {
  const [squares, setSquares] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState("X");
  return html\`
    <div class="game-board">
      <div class="status">Next player: \${currentMove}</div>
      <div class="board-row">
        <\${Square} value=\${squares[0]} onSquareClick=\${() => handlePlay(0)} />
        <\${Square} value=\${squares[1]} onSquareClick=\${() => handlePlay(1)} />
        <\${Square} value=\${squares[2]} onSquareClick=\${() => handlePlay(2)} />
      </div>
      <div class="board-row">
        <\${Square} value=\${squares[3]} onSquareClick=\${() => handlePlay(3)} />
        <\${Square} value=\${squares[4]} onSquareClick=\${() => handlePlay(4)} />
        <\${Square} value=\${squares[5]} onSquareClick=\${() => handlePlay(5)} />
      </div>
      <div class="board-row">
        <\${Square} value=\${squares[6]} onSquareClick=\${() => handlePlay(6)} />
        <\${Square} value=\${squares[7]} onSquareClick=\${() => handlePlay(7)} />
        <\${Square} value=\${squares[8]} onSquareClick=\${() => handlePlay(8)} />
      </div>
        
    </div>
  \`;
}`}</pre>`},
  "U": {name: "timeBy5", label: "Async", paths: ['C', 'W'], done: false, size: "medium",
    desc:"Write code that will console every 5 seconds the current time AND how much\
    time has passed since the page loaded."},
  "V": {name: "sibling2", label: "Events Code Writing", paths: ['K', 'W'], done: false, size: "small",
    desc:html`<div>Given the following HTML and JavaScript, which element(s) could the user need to click on
      for the message to read "Clicked element was a: sibling"
    </div>
      <pre>${`<section id="container">
  <section class="main">
    <div class="wrapper">
      Wrapper
      <input type="text" placeholder="some text" />
    </div>
    <section id="output">
      Clicked Element unknown
    </section>
    <div class="wrapper">
      Another Wrapper
      <input type="text" placeholder="some text" />
    </div>
  </section>
</section>
//script:
let output = document.getElementById("output");
document.querySelector(".main").addEventListener("click", e => {
  let elementType = 'unknown';
  if (e.target.parentElement === output.parentElement) {
    elementType = 'sibling';
  }
  output.textContent = "Clicked Element was a" + elementType;
});`}</pre>`},
  "W": {name: "api", label: "API Endpoints", paths: ['N', 'J'], done: false, size: "small",
    desc:html`<div>Look at the documentation for the <a href="https://pokeapi.co/v2/openapi">Poke API</a> and write a URL for an endpoint
      that will return data for exactly 1 location
    </div>`},
  "X": {name: "api2", label: "API Data Description", paths: ['H', 'V'], done: false, size: "small",
    desc:html`<div>Look at the JSON response to <a href="https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=sunflowers&isOnView=true">this API endpoint</a>, the URL itself, and the <a href="https://metmuseum.github.io/#search-v11">relevant documentation</a>
    and explain <b>to a human</b> what that data is. That is, what information could a human learn from that data?
    </div>`},
  "?": {name: "missing", label: "TBD", paths: ['0'], done: false,
    desc:html`<h2>MISSING LINK</h2>`},
}
//https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=sunflowers&isOnView=true
//

/**
 * DONE I : rewrite to read-the-code > what relation is affected by the event when it is triggered
 * DONE V : (new) trace the code, what is the value of target and current target when this event runs? 
 * DONE W : (new) look at this api and write a URL that will give a single item (pokemon?)
 * DONE X : Look at this JSON, how would you describe this data to a human
 * F : change into code reading: given this code (all the code), what does the website look like after a user enters...
 * T : rewrite to "when should the setters be used and what should they do?""
 * If time :
 *   J: reframe to be more abstract design task (from reqs > you write an object constructor)
 *   M : rewrite to be code reading
 */

function Choice( { next, setPath, setComplete } ){
  return html`<section class="choice">
    <button id="to${next}" onClick=${() => {setPath(next); setComplete(false);}}>${paths[next].label} (${paths[next].size})!</button>  
  </section>`;
}


function App() {
  
  /*Object.keys(paths).forEach(start => {
    let p = start;
    let maxLen = 10;
    let step = start;
    let i = 1;
    while (i <= maxLen && step !== "?") {
      step = paths[step].paths[0];
      p += step;
      i++;
      if (step === start){
        break;
      }
    }
    console.log(p);
    
  });*/
  const [path, setPath] = useState("0");
  const [complete, setComplete] = useState(true);
  const [player, setPlayer] = useState("knight");
  return html`<section id="main">
    <h2>${paths[path].label} (${paths[path].size})</h2>
    <section id="images">
      ${path==="0"? html`<img id="knight" class=${player==="knight"?"chosen":""} src="./assets/knight_transparent.png" onClick=${() => setPlayer("knight")}/>
      <img id="orc" class=${player==="orc"?"chosen":""} src="./assets/orc_transparent.png" onClick=${() => setPlayer("orc")}/>`:
  	  html`<img id="background" src="./assets/${paths[path].size}.png" />
  	  <img id="character" src="./assets/${player}_transparent.png" />`}
    </section>
    <section id="choices">
      <section id="desc">${paths[path].desc}${paths[path].done ? html`<section id="done">COMPLETED</section>`:""}</section>
      ${!complete ? html`<button onClick=${() => {paths[path].done = true;setComplete(true)}}>Completed!</button` : 
      paths[path].paths.map((next) => html`<${Choice} next=${next} setPath=${setPath} setComplete=${setComplete}/>`)}
    </section>
  </section>`;
}

render(html`<${App} />`, document.body);