let emails=[];

function checkDuplicate(){

    let email=document.getElementById("email").value;

    let result=document.getElementById("result");

    if(emails.includes(email))
    {
        result.innerHTML="Duplicate Data Found!";
        result.style.color="red";
    }
    else
    {
        emails.push(email);
        result.innerHTML="Data Saved Successfully!";
        result.style.color="green";
    }
}