let divcheckerboard = document.getElementById("divcheckerboard")
//shortcut
let arrpieces = [
    [null, 'i',null, 'i',null, 'i',null, 'i'],
    [ 'i',null,'i',null, 'i',null, 'i',null],
    [null, 'i',null, 'i',null, 'i',null, 'i'],
    [null, null,null, null,null, null,null, null,],
    [null, null,null, null,null, null,null, null,],
    [ 'b',null, 'b',null, 'b',null, 'b',null],
    [null, 'b',null, 'b',null, 'b',null, 'b'],
    [ 'b',null, 'b',null, 'b',null, 'b',null],
    //this makes an array to set up the pieces and game board

];

for (let i=0; i<8; i++){
    //loop through 8 rows

for (let j=0; j<8; j++){
    //loop threw 8 colums

let divcheckersquare = document.createElement("div");
//creates a new div

divcheckersquare.classList.add ("checkersquare");
//assings the css to the div

divcheckersquare.setAttribute("id", "div" + i + j);
//set an id for each square using rows and colums

if ((i+j) % 2==1){
    divcheckersquare.classList.add("checkersquarealt");
//checks to see if the row and colum is not even
    divcheckersquare.addEventListener("click", move)
}

divcheckerboard.appendChild(divcheckersquare);
//adds the square to the board
if (arrpieces[i][j]) {
    //checks the array to see if their should be a piece thier

createpiece("piece" + i + j, "checkerpiece-" + arrpieces [i][j],divcheckersquare)
}
//calls the function to create a piece

}

}

function createpiece(pieceid, piececlass, divsquare){
    //function to create the pieces

    let divpiece = document.createElement("div");
    //creates a div that is a circle

    divpiece.setAttribute("id", pieceid);
    //sets the id

    divpiece.classList.add("checkerpiece");
    //adds css class

        divpiece.classList.add(piececlass);
        //adds css to make the color of the pieces

        divpiece.addEventListener("click", storepid)

        divsquare.appendChild(divpiece);
        //add the piece to the square
}

function move(event){
    //function to move the pieces

    let span = document.getElementById("span")
    //console.log("move function was called")

let newsquareid = event.target.id;
//gets the id of whatever was clicked on

//console.log("newsquareid="+ newsquareid);

newsquareid = newsquareid.replace("div", "").replace ("piece","")
//removes piece and div from the square id

//console.log("newsquareid="+ newsquareid);

let selectedpiece = span.dataset.value;
//gets value of piece  from span

//console.log("selectedpiece=" + selectedpiece);
if (typeof selectedpiece != "undefined" && newsquareid != selectedpiece){
    //console.log("move piece");

//making sure the next square we clicked on is valid

let sourcediv = document.getElementById ("div" + selectedpiece)
//gets the source square

let selectedpiecediv = document.getElementById ("piece" + selectedpiece)
//get the piece element
let selectedpiececolor = selectedpiecediv.classList[1]
//gets the piece color class
sourcediv.removeChild(selectedpiecediv)
//removes the piece from  original square

let targetdiv = document.getElementById ("div" + newsquareid);
//get the target square

createpiece("piece" + newsquareid, selectedpiececolor, targetdiv)
//place piece in new square
 span.dataset.value = "";
 //clears the selected piece after moving

}


}


function storepid(event)
//function for storing the pieces
{
let span = document.getElementById("span")
//gets the span used to store selected piece data

    let selectedpiece = event.target.id;
    //gets the clicked piece id

    //console.log("[storepiece] selectedpiece=" + selectedpiece)

   

   selectedpiece = selectedpiece.replace ("piece","")
   //clean id

    span.dataset.value = selectedpiece;
    //store piece id in span data value
}