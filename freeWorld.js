// Free-roam return points and transfers must agree even outside city limits.
export function freeWorld(space,x){
 return space===22?11:space===21?10:space===15?9:space===14?8:space===13?7:space===11?6:space===10?5:space===9?4:space===4?2:space===7||space===6||x< -1500?3:1
}
