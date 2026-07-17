// a array to show all possbile numerical values of the cards in total 51
var deck = [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6,7,7,7,7,8,8,8,8,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11];
// an arrary to show all possible symbols
var symbol= ["clubs","spades","diamonds","hearts"];
// arrary to show exceptions equal to tenn

var ex = ["Jacks","Queen","King"];
var newarr= [];
var arrdo = [];
var sum =0;

function start(){
    var play = readBoolean("Would you like to play? type yes or no");
    
    if(play){
        for(var i=0;i<5;i++){
            var ranNum = Randomizer.nextInt(0,47);
            var userNum = deck[ranNum];
            var ranSym = Randomizer.nextInt(0,3);
            var userSym = symbol[ranSym];
            arrdo.push(userNum);
            if(userNum==10){
                var ranS = Randomizer.nextInt(0,2);
                var ranT = ex[ranS];
                var l =ranT+" "+userSym;
                println(l);
            }
            else if(userNum==11){
                ranS = "Ace";
                var l = ranS+" "+userSym;
                println(l);
            }else{
                var l =userNum+" "+userSym;
                println(l);
            }
            
            newarr.push(l);
            sum= sum+userNum;
            
        }
        println("you have the sum of "+sum);
            
        while(sum!=21){
            var addorsub = readLine("do you want to remove/add then enter remove or add or enter stop? ");
            if(addorsub=="stop"){
                break;
            }
            if(addorsub=="remove"){
                var cred = newarr.length;
                if(cred>0){
                    var userChoice = readInt("which card removed 1-"+cred+"? ");
                    while(userChoice>cred){
                        println("not possible value!");
                        var userChoice = readInt("which card removed 1-"+cred+"?  ");
                    }
                    var r = userChoice-1;
                    var rem = arrdo[r];
                    newarr.remove(r);
                    arrdo.remove(r);
                    sum = sum-rem;
                    println(newarr);
                    println(sum);
                }else{
                    println("you have to add!!");
                }
            }else{
                if(addorsub=="add"){
                    var cred = newarr.length;
                    var userAddNum = readInt("how many cards would u like to add? ");
                    var dec = cred+userAddNum<=5;
                    if(dec){
                        for(var i=0;i<userAddNum;i++){
                            var ranNum = Randomizer.nextInt(0,51);
                            var userNum = deck[ranNum];
                            var ranSym = Randomizer.nextInt(0,3);
                            var userSym = symbol[ranSym];
                            arrdo.push(userNum);
                            if(userNum==10){
                                var ranS = Randomizer.nextInt(0,2);
                                var ranT = ex[ranS];
                                var l =ranT+" "+userSym;
                                println(l);
                            }
                            else if(userNum==11){
                                ranS = "Ace";
                                var l = ranS+" "+userSym;
                                println(l);
                            }else{
                                var l =userNum+" "+userSym;
                                println(l);
                            }
                                    
                            newarr.push(l);
                            sum= sum+userNum;
                        }
                        println(newarr);
                        println(sum);    
                    }else{
                        println("too many cards!! ")
                    }
                            
                }
                
            }
            
            
        }

    }
}