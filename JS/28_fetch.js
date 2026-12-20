const response = await fetch(
    "https://dummyjson.com/users/1"
);
async function User(){
    const response = await fetch(
    "https://dummyjson.com/users/1"
    );   
    const user=await response.json()
    console.log(user);
}

User()

