// 1. Variables
// Declare variables using both let and const
const restaurantName = "Foodie's Hub";
let visitCount = 1;
console.log("Restaurant Name (const):", restaurantName);
console.log("Initial Visit Count (let):", visitCount);

// Dynamically update at least one variable using let
visitCount++;
console.log("Updated Visit Count:", visitCount);
// Attempt reassignment of a const variable and observe/log the behavior
try {
    restaurantName = "New Foodie's Hub";
} catch (error) {
    console.error("Const Reassignment Error caught:", error.message);
}
document.addEventListener('DOMContentLoaded', () => {
    // 5. Pop-up Boxes
    // alert() to welcome the user
    alert("Welcome to " + restaurantName + "!");
    // prompt() to capture user data
    let userName = prompt("Please enter your name:", "Foodie");
    if (!userName) userName = "Foodie"; // Default if user cancels or leaves blank
    // confirm() to control behavior
    let wantsSpecial = confirm("Would you like to discover our special dish today?");
    
    // 2. Functions
    // Function Declaration
    function greetUser(name) {
        return `Welcome, ${name}!`;
    }
    
    // Function Expression
    const getVisitMessage = function(count) {
        return `You are visitor #${count}. Enjoy your meal!`;
    };
    
    // Arrow Function
    const updateDOM = (id, text) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    };

    // Use functions to dynamically update website content
    // Specifically updating the H1 tag
    updateDOM('hero-title', greetUser(userName));
    console.log(getVisitMessage(visitCount));
    
    // 3. Objects
    const specialDish = {
        name: "Andhra Special Biryani",
        price: 250,
        rating: 4.9,
        
        // 4. Methods
        // Use "this" keyword inside the method
        getDetails: function() {
            return `${this.name} - ₹${this.price} (Rating: ⭐ ${this.rating})`;
        },
        
        // Method to modify object data
        updatePrice: function(newPrice) {
            this.price = newPrice;
        }
    };
    // Access properties using Dot notation
    console.log("Dish Name (Dot notation):", specialDish.name);
    // Access properties using Bracket notation
    console.log("Dish Price (Bracket notation):", specialDish["price"]);
    
    // Update object properties dynamically
    specialDish.updatePrice(280);
    console.log("Updated Dish Price:", specialDish.price);
    
    // Log the object in the console
    console.log("Special Dish Object:", specialDish);

    // Display user responses and object data on the webpage
    const outputDiv = document.getElementById('js-output');
    if (wantsSpecial && outputDiv) {
        outputDiv.innerHTML = `<strong>Today's Special:</strong> ${specialDish.getDetails()} <br><small>We are glad you chose to see this, ${userName}!</small>`;
    } else if (outputDiv) {
        outputDiv.innerHTML = `Feel free to explore our menu, ${userName}.`;
    }

    // 6. Events and Event Listeners
    // Event 1: 'click' - Update content dynamically
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', (event) => {
            // Prevent immediate navigation so we can show JS in action
            event.preventDefault(); 
            
            // Reusing a function (updateDOM) here
            updateDOM('explore-btn', 'Thinking...');
            exploreBtn.style.backgroundColor = '#4caf50'; // green

            // 4. Methods continued: Trigger the method using a user action (event)
            // Modify object data and access properties through the method
            specialDish.updatePrice(220); // Price reduction as a special offer
            const methodResult = specialDish.getDetails(); // call method
            
            // Display the result on the webpage dynamically
            outputDiv.innerHTML = `<p style="color: darkgreen;"><strong>Special Offer Unlocked!</strong><br>${methodResult}<br>Directing you to our menu...</p>`;
            
            // Proceed to the next page after short delay
            setTimeout(() => {
                window.location.href = "menu.html";
            }, 3000);
        });
    }

    // Event 2: 'mouseover' and 'mouseout' - Modify style or attributes
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseover', () => {
            // Modify style
            logo.style.color = "#ffdd57"; // Set color to yellow/gold
            logo.style.transform = "scale(1.1)";
            logo.style.transition = "all 0.3s ease";
            logo.setAttribute('title', 'Foodie\'s Hub - Home Page'); // Modify attribute
        });
        
        logo.addEventListener('mouseout', () => {
            // Revert style
            logo.style.color = "";
            logo.style.transform = "none";
        });
    }
});
