function createGreeting() {
    // Declare Variables
    let nameValue = document.getElementById("nameInput").value;
    let magicWordValue = document.getElementById("magicWordInput").value;

    // Create Greeting Message
    let greetingMessage = "Greetings, " + nameValue + "! May the power of " + magicWordValue + " be with you!";

    // Display on Webpage
    document.getElementById("greetingOutput").innerHTML = greetingMessage;

    // Display in an alert box
    alert(greetingMessage);
}