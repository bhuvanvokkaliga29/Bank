const chatWindow = document.getElementById('chatWindow');
const userInput = document.getElementById('userInput');

// Chatbot script
let step = 0;
let userData = {};

const steps = [
    "Welcome to BankPro! Let's apply for your loan. What is your full name?",
    "Thank you! What is your father's full name?",
    "Great! Please enter your date of birth (format: dd-mm-yyyy):",
    "Please provide your email address.",
    "Got it. Now, can you share your phone number?",
    "Great! Please enter your Aadhar card number (in the format 1234 5678 9012):",
    "Now, enter your PAN card details (format: ABCDE1234F):",
    "What is your current address? (Special characters are allowed)",
    "Do you already have a bank account with us? (Type 'Yes' or 'No')",
    "What type of loan are you looking for? Here are your options: <br> 1. Business Loan <br> 2. Personal Loan <br> 3. Home Loan (Enter the number corresponding to your choice)",
    "What kind of business are you planning to start? Here are your options: <br> 1. Vegetables and Fruits <br> 2. Small Grocery Store <br> 3. Small Textile Shop <br> 4. Small Restaurant <br> 5. Others (If none of the above, type '5')",
    "Do you have any experience in the business you are planning to start? Please answer with 'Yes' or 'No'.",
    "Is your shop located near any professional landmarks, such as a college, mall, popular living community, or others? Please specify the landmark.",
    "Why did you choose this business field?",
    "Thank you for the details. Let's check your eligibility based on the loan guidelines."
];

// Simulate bot response
function botResponse(message) {
    const botMessage = document.createElement('div');
    botMessage.classList.add('chat-message', 'bot');
    botMessage.innerHTML = `<span class="message">${message}</span>`;
    chatWindow.appendChild(botMessage);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Handle user input
function handleEnter(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Display user message
    const userMessage = document.createElement('div');
    userMessage.classList.add('chat-message', 'user');
    userMessage.innerHTML = `<span class="message">${message}</span>`;
    chatWindow.appendChild(userMessage);

    // Process the response
    setTimeout(() => processStep(message), 500);

    userInput.value = '';
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function processStep(message) {
    switch (step) {
        case 0: // Name validation
            if (/^[a-zA-Z\s]+$/.test(message)) {
                userData.name = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Name should only contain letters. Please try again.");
            }
            break;

        case 1: // Father's name validation
            if (/^[a-zA-Z\s]+$/.test(message)) {
                userData.fatherName = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Father's name should only contain letters. Please try again.");
            }
            break;

        case 2: // DOB validation
            if (/^\d{2}-\d{2}-\d{4}$/.test(message)) {
                const [day, month, year] = message.split('-').map(Number);
                const dob = new Date(year, month - 1, day);

                if (
                    dob.getFullYear() === year &&
                    dob.getMonth() === month - 1 &&
                    dob.getDate() === day &&
                    dob <= new Date()
                ) {
                    userData.dob = message;

                    // Calculate age
                    const age = calculateAge(dob);
                    userData.age = age;
                    

                    if(age<18){
                        botResponse("You are not eligible to apply business loan as you are under 18");
                        break;
                    }
                    if(age>60){
                        botResponse("You are not eligible to apply business loan instead you can apply personal loan as your age exceeds 60");
                        break;
                    }
                


                    step++;
                    botResponse(`Thank you. Based on your DOB, your age is ${age} years.`);
                    botResponse(steps[step]);
                }
                
                 else {
                    botResponse(" Please enter a valid date in the format dd-mm-yyyy. Ensure it's not a future date.");
                }
            } else {
                botResponse(" Date of birth must be in the format dd-mm-yyyy. Please try again.");
            }
            break;

        case 3: // Email validation
            if (/^[a-z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-z]{2,4}$/.test(message) && message.endsWith(".com")) {
                userData.email = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Email must start with a lowercase letter and end with '.com'. Please try again.");
            }
            break;

        case 4: // Phone number validation
            if (/^\d{10}$/.test(message)) {
                userData.phone = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Mobile number must be exactly 10 digits and contain only numbers. Please try again.");
            }
            break;

        case 5: // Aadhar card validation
            if (/^\d{4}\s\d{4}\s\d{4}$/.test(message)) {
                userData.aadhar = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Aadhar number must be in the format 1234 5678 9012 and contain only numbers. Please try again.");
            }
            break;

        case 6: // PAN card validation
            if (/^[A-Z]{5}\d{4}[A-Z]$/.test(message)) {
                userData.pan = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" PAN card must be in the format ABCDE1234F with 5 uppercase letters, 4 digits, and 1 uppercase letter at the end. Please try again.");
            }
            break;

        case 7: // Address validation
            if (message.length > 0) {
                userData.address = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Address cannot be empty. Please try again.");
            }
            break;

        case 8: // Bank account check
            if (message.toLowerCase() === "yes") {
                userData.hasBankAccount = message;
                step++;
                botResponse(steps[step]);
            } else if (message.toLowerCase() === "no") {
                botResponse("You need to have a bank account to apply for a loan. Please visit your nearest bank branch.");
            } else {
                botResponse("Please answer with 'Yes' or 'No'.");
            }
            break;

        case 9: // Loan type
            if (message === "1" || message === "2" || message === "3") {
                userData.loanType = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse("Please provide a valid loan type.");
            }
            break;

        case 10: // Business type (for business loans)
            if (message === "1" || message === "2" || message === "3" || message === "4" || message === "5") {
                userData.businessType = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse("Please provide a valid business type.");
            }
            break;

        case 11: // Business experience
            if (message.toLowerCase() === "yes" || message.toLowerCase() === "no") {
                userData.businessExperience = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse("Please answer with 'Yes' or 'No'.");
            }
            break;

        case 12: //Business Field
        if (/^[a-zA-Z\s]+$/.test(message)) {
            userData.fatherName = message;
            step++;
            botResponse(steps[step]);
        } else {
            botResponse(" Please Enter in text Format ");
        }
        break;

        case 13: // Monthly income validation
            if (/^\d+$/.test(message)) {
                userData.monthlyIncome = message;
                step++;
                botResponse(steps[step]);
            } else {
                botResponse(" Please enter a valid monthly income in INR.");
            }
            
            
            if(message<=10000){
                botResponse("Shortly we will contact you");
            }
            
            if(message>=10000 && message<=15000){
                botResponse("The loan amount issue to you will be around 10k-30k and your duration will be 6-12 months then rate of intrest will be up to 8-12% ");
            }
            if(message>=15000 && message<=25000){
                botResponse("The loan amount issue to you will be around 30k-50k and your duration will be 12-18 months then rate of intrest will be up to 10-14% ");
            }
            if(message>=25000 && message<=35000){
                botResponse("The loan amount issue to you will be around 50-100k and your duration will be 12-24 months then rate of intrest will be up to 10-16% ");
            } 
            if(message>35000){
                botResponse("The loan amount issue to you will be around 100000-200000 and your duration will be 18-36 months then rate of intrest will be up to 12-18%");
            } 
            break;
    }
}

// Age calculation logic
function calculateAge(dob) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age;
}

// Initialize
botResponse(steps[step]);
