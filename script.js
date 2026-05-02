function toggleTheme(){
    document.body.classList.toggle("dark");
}
function changeMap(){
    let branch =document.getElementById("branch").value;
    let map =document.getElementById("map");

    if (branch=="Cairo"){
        map.src= "https://maps.app.goo.gl/vPa1mEBP4Z6eFAJC7";
    }else {
        map.src = "https://www.google.com/maps?q=alexandria&output=embed";
    }
}
const ticketInput =document.getElementById("tickets");
const typeInput=document.getElementById("type");
const total=document.getElementById("total");
document.getElementById("ticketForm").addEventListener("reset", () => {
    total.innerText = 0;
    document.getElementById("successMsg").innerText = "";
});
function calculatePrice(){
    let tickets = Number(ticketInput.value);
    let price=Number(typeInput.value);
    if (tickets && price){
        let totalPrice=tickets * price;
        if(tickets>3){
            totalPrice*=0.9;
        }
        total.innerText =totalPrice;
    }else{
        total.innerText=0;
    }
}
ticketInput.addEventListener("input",calculatePrice);
typeInput.addEventListener("change",calculatePrice);
document.getElementById("ticketForm").addEventListener("submit",function(e)
{
    e.preventDefault();
    let valid=true;
    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value;
    let tickets = Number(ticketInput.value);
    let type=typeInput.value;
    document.querySelectorAll(".error").forEach(e=>e.innerText="");
    if (name==""){
         document.getElementById("nameError").innerText="Name is required";
         valid=false;
    }
    if (email === "" || !email.includes("@")) {
        document.getElementById("emailError").innerText = "Valid email required";
        valid = false;
    }

    if ( tickets==="" || tickets <= 0) {
        document.getElementById("ticketError").innerText = "Enter valid number";
        valid = false;
    } 
    if (valid) {
    const msg = document.getElementById("successMsg");
    msg.innerText = "Booking Successful ✅";
    setTimeout(() => msg.innerText = "", 3000);
}
    if (type === "") {
    document.getElementById("typeerror").innerText = "Select ticket type";
    valid = false;
}
    });
// function toggleMenu() {
//     document.getElementById("sidebar").classList.toggle("closed");
// }
function toggleMenu() {
    document.body.classList.toggle("sidebar-closed");
}
// if (valid) {
//     document.getElementById("successMsg").innerText = "Booking Successful ✅";

//     // show ticket
//     document.getElementById("ticketBox").style.display = "block";

//     // fill data
//     document.getElementById("tName").innerText = name;
//     document.getElementById("tEmail").innerText = email;
//     document.getElementById("tCount").innerText = tickets;
//     document.getElementById("tTotal").innerText = total.innerText;
// }