
    function signup(userName) {
    let users = ["ravi", "moni", "anjali", "rahul"]; 

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}
console.log(signup("anjali"));
console.log(signup("moni"));   
console.log(signup("shata"));  

