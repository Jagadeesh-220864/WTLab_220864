
// TASK 1: VariableS
// Declare variables using var, let, and const
var companyName = "TechHaven Electronics";
let productPrice = 49.99;
const initialGreeting = "Welcome to the best electronics store!";

// Display outputs in the console
console.log("----- Task 1: Variables -----");
console.log("Company (var):", companyName);
console.log("Price (let): $" + productPrice);
console.log("Greeting (const):", initialGreeting);

// Use variables in the webpage dynamically
document.getElementById('shop-title').innerText = companyName;
document.getElementById('item-price').innerText = "$" + productPrice.toFixed(2);

// TASK 2: Functions
console.log("\n----- Task 2: Functions -----");

// Standard function for multiplication (calculating total)
function calculateTotal(price, quantity) {
    let result = price * quantity;
    console.log(`Calculating standard function: ${price} * ${quantity} = ${result}`);
    return result;
}

// Arrow function for UI updates
const updateWebpageTotal = (totalAmount) => {
    document.getElementById('total-price').innerText = totalAmount.toFixed(2);
    console.log("Total updated on webpage dynamically via arrow function.");
};

document.getElementById('calc-btn').addEventListener('click', () => {
    let quantityToBuy = 3;
    document.getElementById('quantity-display').innerText = quantityToBuy;
    // Calling standard function
    let finalAmount = calculateTotal(productPrice, quantityToBuy);
    // Calling arrow function
    updateWebpageTotal(finalAmount);
});

// TASK 3: Built-in Functions & TASK 7: Interactive
document.getElementById('greet-btn').addEventListener('click', () => {
    // Built-in function: prompt() to ask user's name
    let userName = prompt("Please enter your name for a personalized greeting:");

    if (userName && userName.trim() !== "") {
        // Built-in function: alert()
        alert(`Hello ${userName}! Welcome to TechHaven.`);

        // Display user input dynamically on webpage
        document.getElementById('greeting-msg').innerText = `Hello, ${userName}! ${initialGreeting}`;

        // Built-in function: console.log() for debugging
        console.log("Task 3/7: Personalized greeting generated for:", userName);
    } else {
        alert("You did not provide a valid name.");
        console.log("Task 3/7 Debug: User skipped or cancelled the prompt.");
    }
});

// TASK 4: DOM Manipulation
// Change paragraph text when clicked
function updateAboutText() {
    // Use getElementById to change HTML content
    let descElement = document.getElementById('about-text');
    descElement.innerText = "We offer lightning fast delivery for premium gadgets and accessories! Rated #1 in the region.";
    console.log("Task 4: Description paragraph content changed via DOM manipulation.");
}

// Add and remove content dynamically
const dynamicContainer = document.getElementById('dynamic-container');
let eventCounter = 0;

document.getElementById('add-btn').addEventListener('click', () => {
    eventCounter++;

    // Create new element dynamically
    let newDiv = document.createElement('div');
    newDiv.className = 'dynamic-item';
    newDiv.innerText = "Shipping Checkpoint #" + eventCounter + " reached.";

    dynamicContainer.appendChild(newDiv);
    console.log("Task 4: Appended child to DOM. Event #" + eventCounter);
});

document.getElementById('remove-btn').addEventListener('click', () => {
    // Remove content dynamically
    if (dynamicContainer.lastChild) {
        dynamicContainer.removeChild(dynamicContainer.lastChild);
        console.log(`Task 4: Removed a checkpoint. Remaining: ${dynamicContainer.childElementCount}`);
        eventCounter--;
    } else {
        alert("There are no events left to remove!");
        console.error("Task 4 Error: Attempted to remove from empty container.");
    }
});

// TASK 5: Styling with JavaScript
function changeBoxStyle() {
    let box = document.getElementById('style-box');

    // Change color, font size, and background dynamically using inline styles
    box.style.background = "linear-gradient(45deg, #f59e0b, #ef4444)";
    box.style.color = "white";
    box.style.fontSize = "24px";
    box.style.border = "2px solid rgba(255, 255, 255, 0.5)";
    box.style.borderRadius = "30px";
    box.innerText = "System Ovveride!";

    console.log("Task 5: Applied inline CSS styles using JavaScript.");
}

// Toggle button to switch between two styles
document.getElementById('theme-btn').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    if(document.body.classList.contains('light-mode')) {
        console.log("Task 5: Switched to Light Theme.");
    } else {
        console.log("Task 5: Switched to Dark Theme (Default).");
    }
});

// TASK 6: Events and Functions
let interactiveBox = document.getElementById('style-box');

// Mouseover event to change styles
interactiveBox.addEventListener('mouseover', () => {
    interactiveBox.style.transform = "scale(1.1) rotate(2deg)";
    console.log("Task 6 Event: Mouse is hovering over the box.");
});

// Mouseout event to revert styles
interactiveBox.addEventListener('mouseout', () => {
    interactiveBox.style.transform = "scale(1) rotate(0deg)";
    console.log("Task 6 Event: Mouse left the box.");
});

// Form submission Event & Input Validation (Task 7)
document.getElementById('contact-form').addEventListener('submit', function (event) {
    // Triggered on form submit
    event.preventDefault(); // Prevent page reload

    let nameVal = document.getElementById('user-name').value;
    let emailVal = document.getElementById('user-email').value;
    let feedback = document.getElementById('form-feedback');

    // Task 7: Input Validation
    if (nameVal.trim() === "" || emailVal.trim() === "") {
        feedback.innerText = "Validation Error: Name and Email cannot be empty!";
        feedback.style.color = "#ff4757"; // Red color for error
        console.warn("Task 6/7: Form submission blocked due to validation failure.");
    } else {
        feedback.innerText = `Success! Thank you ${nameVal}. We will contact you at ${emailVal} soon.`;
        feedback.style.color = "#2ed573"; // Green color for success
        console.log(`Task 6/7: Form submitted successfully. \nName: ${nameVal} \nEmail: ${emailVal}`);

        // Reset the form fields
        this.reset();
    }
});
