function createBankAccount(initialBalance){
    let balance=initialBalance
    return {
        deposit:function(amount){
            balance+=amount
            console.log(`Deposited: ${amount}. New Balance: ${balance}`)
        },
        widraw:function(amount){
            if(amount>balance){
                console.log("Insufficient Funds")
            }else{
                balance-=amount
                console.log(`Widraw: ${amount}. New Balance: ${balance}`)
            }
        },
        balance(){
            console.log(`Current Balance: ${balance}`)
        }
    }
}
let account=createBankAccount(1000)
account.deposit(500)
account.widraw(200)
account.balance()