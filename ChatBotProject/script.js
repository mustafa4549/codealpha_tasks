function sendMessage(){

    let input = document.getElementById("userInput");
    let message = input.value.toLowerCase();

    let response = "";

    if(message === "hello"){
        response = "Hi! How can I help you?";
    }
    else if(message === "fees"){
        response = "Please contact the accounts department.";
    }
    else if(message === "timings"){
        response = "College timings are 9 AM to 4 PM.";
    }
    else if(message === "admission"){
        response = "Admissions are currently open.";
    }
    else{
        response = "Sorry, I don't understand.";
    }

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML += "<p><b>You:</b> " + message + "</p>";
    chatbox.innerHTML += "<p><b>Bot:</b> " + response + "</p>";

    input.value="";
}