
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

function login(userName, password) {
    let users = [ "ravi", "moni", "anjali", "rahul"];

    if (users.includes(userName) && password === "Emp@123") {
        return "Login Successful";
    } else if (users.includes(userName) && password !== "Emp@123") {
        return "Wrong Password....";
    }
    else{
        return "User Not Found, Please Signup";
    }
}
console.log(login("anjali", "Emp@123"));
console.log(login("moni", "wrongpass"));   
console.log(login("shata", "Emp@123"));