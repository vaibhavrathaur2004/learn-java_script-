let currentPlayer = "X";
let arr= Array(9).fill(null)
console.log(arr);
function winingCheck(){

    const wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

   
    if(
        (arr[0] !== null && arr[0] === arr[1] && arr[1] === arr[2]) ||
        (arr[3] !== null && arr[3] === arr[4] && arr[4] === arr[5]) ||
        (arr[6] !== null && arr[6] === arr[7] && arr[7] === arr[8]) ||
        (arr[0] !== null && arr[0] === arr[3] && arr[3] === arr[6]) ||
        (arr[1] !== null && arr[1] === arr[4] && arr[4] === arr[7]) ||

        (arr[2] !== null && arr[2] === arr[5] && arr[5] === arr[8]) ||
        (arr[0] !== null && arr[0] === arr[4] && arr[4] === arr[8]) ||
        (arr[2] !== null && arr[2] === arr[4] && arr[4] === arr[6]) 
    ){
        document.write(`The Winner is ${currentPlayer}`)
        return
    }
    if(! arr.some((e) => e === null)){
         document.write(`The game is draw`)
    }
}


function handelechance(e){
    if(arr[e.id] !== null) return
    arr[e.id] = currentPlayer
    
    console.log(arr);
    e.textContent = currentPlayer
    winingCheck()
    currentPlayer = currentPlayer === "X" ? "O" :"X" ;

}

