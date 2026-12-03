const callcost = 45
let airtime = 500
let callmade = 0;

while ( airtime >= callcost){
    airtime = airtime - callcost;
    callmade++;
    console.log("calls" + callmade + "remaing balance: $" + airtime)
};

console.log(" insuficent balance. please recharge. balance : $" + airtime);

