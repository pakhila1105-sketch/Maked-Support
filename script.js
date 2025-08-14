
let problems = [
    { id: 1, category: "Mental Illness", description: "I'm feeling overwhelmed with stress." },
    { id: 2, category: "Depression", description: "Struggling with low mood lately." },
    { id: 3, category: "Anxiety", description: "Dealing with anxiety attacks frequently." },
];

let replies = [
    { problemId: 1, user: "User 3", message: "Reply to Problem 1" },
    { problemId: 2, user: "User 4", message: "Reply to Problem 2" }
];

function renderProblemDescription(category) {
    const categoryTitle = document.getElementById('category-title');
    categoryTitle.innerText = category;

    const problemListContainer = document.getElementById('problem-list');
    problemListContainer.innerHTML = ''; 

    problems.forEach(problem => {
        if (problem.category === category) {
            const problemElement = document.createElement('div');
            problemElement.classList.add('problem');
            problemElement.innerHTML = `<h3>${problem.category}</h3><p>${problem.description}</p>`;
            problemListContainer.appendChild(problemElement);
        }
    });

    const problemDescription = document.getElementById('problem-description');
    const problemText = document.getElementById('problem-text');
    const submitButton = document.getElementById('submit-problem');

    submitButton.addEventListener('click', () => {
        const newProblem = {
            id: problems.length + 1,
            category: category,
            description: problemText.value.trim() 
        };
        problems.push(newProblem);
        problemText.value = '';
        const newProblemElement = document.createElement('div');
        newProblemElement.classList.add('problem');
        newProblemElement.innerHTML = `<h3>${newProblem.category}</h3><p>${newProblem.description}</p>`;
        document.getElementById('problem-list').appendChild(newProblemElement);
    });


    const repliesContainer = document.getElementById('replies');
    repliesContainer.innerHTML = '';
    const currentProblemReplies = replies.filter(reply => reply.problemId === category); 
    if (currentProblemReplies.length > 0) {
        currentProblemReplies.forEach(reply => {
            const replyElement = document.createElement('div');
            replyElement.classList.add('reply');
            replyElement.innerHTML = `<p>${reply.user}: ${reply.message}</p>`;
            repliesContainer.appendChild(replyElement);
        });
    } else {
        const noReplies = document.createElement('p');
        noReplies.textContent = 'No replies yet.';
        repliesContainer.appendChild(noReplies);
    }
}

function getParameterByName(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

document.addEventListener('DOMContentLoaded', () => {
    const category = getParameterByName('category');
    renderProblemDescription(category);
});




document.addEventListener('DOMContentLoaded', function() {
    const notificationList = document.getElementById('notification-list');

    
    const notifications = [
        {
            id: 1,
            title: 'New Reply',
            message: 'Someone replied to your problem about mental illness.',
            time: '2 hours ago'
        },
        {
            id: 2,
            title: 'New Problem Submitted',
            message: 'i want some suggetions regrading depression.',
            time: '4 hours ago'
        },
        {
            id: 3,
            title: 'System Update',
            message: 'some had replied experiences you have shared .',
            time: '1 day ago'
        }
    ];

    
    function displayNotification(notification) {
        const notificationDiv = document.createElement('div');
        notificationDiv.className = 'notification';

        const notificationTitle = document.createElement('p');
        notificationTitle.innerHTML = `<strong>${notification.title}:</strong> ${notification.message}`;
        notificationDiv.appendChild(notificationTitle);

        const notificationTime = document.createElement('p');
        notificationTime.innerHTML = `<em>${notification.time}</em>`;
        notificationDiv.appendChild(notificationTime);

        const replyButton = document.createElement('button');
        replyButton.className = 'reply-button';
        replyButton.textContent = 'Reply';
        replyButton.dataset.chatId = notification.id; 
        notificationDiv.appendChild(replyButton);

        
        replyButton.addEventListener('click', function() {
            const chatId = replyButton.dataset.chatId;
            window.location.href = `chats.html?chatId=${chatId}`; 
        });

        notificationList.appendChild(notificationDiv);
    }

    
    notifications.forEach(notification => {
        displayNotification(notification);
    });
});







document.addEventListener('DOMContentLoaded', function() {
    const chatContainer = document.getElementById('chat-container');
    const replyText = document.getElementById('reply-text');
    const submitReplyButton = document.getElementById('submit-reply');

    // chats
    const chats = {
        1: [
            { sender: 'User1', message: 'I am experiencing anxiety. Any suggestions?' },
            { sender: 'User2', message: 'Try to practice mindfulness and meditation.' }
        ],
        2: [
            { sender: 'User1', message: 'I am feeling depressed. What should I do?' },
            { sender: 'User2', message: 'It’s important to talk to a therapist or counselor.' }
        ],
        3: [
            { sender: 'System', message: 'The system will undergo maintenance tonight at 12:00 AM.' }
        ],
        4: [
            { sender: 'User3', message: 'I have been feeling very stressed due to work pressure.' },
            { sender: 'User4', message: 'Try to manage your time better and take breaks when needed.' }
        ],
        5: [
            { sender: 'User5', message: 'How do you deal with imposter syndrome?' },
            { sender: 'User6', message: 'Remind yourself of your accomplishments and talk to a mentor.' }
        ]
    };

    // Function to get URL query parameter
    function getQueryParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }

    // Function to display chat messages
    function displayChatMessages(chatId) {
        chatContainer.innerHTML = '';
        const messages = chats[chatId] || [];
        messages.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'chat-message';
            messageDiv.textContent = `${msg.sender}: ${msg.message}`;
            chatContainer.appendChild(messageDiv);
        });
    }

    // Get the chatId from the URL
    const chatId = getQueryParam('chatId');
    if (chatId) {
        displayChatMessages(chatId);
    } else {
        // Display a default message if no chatId is provided
        chatContainer.innerHTML = '<p>Select a chat to view the messages.</p>';
    }

    // Handle reply submission
    submitReplyButton.addEventListener('click', function() {
        const replyTextValue = replyText.value.trim();
        if (replyTextValue) {
            // Normally, you would send the reply to the server here
            console.log(`Reply submitted for chat ${chatId}: ${replyTextValue}`);
            // Add the new message to the chat (this would normally be done after a successful server response)
            if (!chats[chatId]) {
                chats[chatId] = [];
            }
            chats[chatId].push({ sender: 'unknown', message: replyTextValue });
            displayChatMessages(chatId);
            replyText.value = '';
        } else {
            alert('Please enter a reply.');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const signinForm = document.getElementById('signin-form');

    signinForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Here you would typically send an AJAX request to your backend for authentication
        // For demonstration purposes, let's assume a simple check
        if (username === 'demo' && password === 'demo') {
            alert('Sign in successful! Redirecting to Home page...');
            window.location.href = 'index.html'; // Redirect to the Home page
        } else {
            alert('Invalid username or password. Please try again.');
            // Optionally, clear input fields on incorrect login attempt
            // document.getElementById('username').value = '';
            // document.getElementById('password').value = '';
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const chatContainer = document.getElementById('message-replies-container');
    
    // Example chats with combined messages and replies
    const chats = {
        1: [
            { sender: 'User1', message: 'I am experiencing anxiety. Any suggestions?' },
            { sender: 'User2', message: 'Try to practice mindfulness and meditation.' },
            { sender: 'User3', message: 'I agree, mindfulness helps a lot!' }
        ],
        2: [
            { sender: 'User1', message: 'I am feeling depressed. What should I do?' },
            { sender: 'User2', message: 'It’s important to talk to a therapist or counselor.' },
            { sender: 'User3', message: 'Talking to friends also helps.' }
        ],
        // Add more chats as needed
    }
});

    
    // Function to get URL query parameter
    function getQueryParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }
    
    // Function to display chat messages and replies
    function displayChatMessages(chatId) {
        chatContainer.innerHTML = '';
        const messagesAndReplies = chats[chatId] || [];
        messagesAndReplies.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message-reply';
            messageDiv.textContent = $(msg.sender); $(msg.message);
            chatContainer.appendChild(messageDiv);
        });
    }





// Function to handle sign in
function signIn(username, password) {
    // Perform authentication logic here (replace with actual authentication mechanism)
    // For demonstration, using hardcoded credentials
    if (username === 'user' && password === 'password') {
        // Redirect to Home page after successful sign-in
        window.location.href = 'index.html';
    } else {
        alert('Invalid username or password. Please try again.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('signin-form');

    signInForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form submission

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        signIn(username, password); // Call signIn function with entered credentials
    });

    // Sign Up button functionality (if needed)
    const signUpButton = document.getElementById('signup-button');
    signUpButton.addEventListener('click', function() {
        // Redirect to sign up page or handle sign up logic
        alert('Sign up functionality is not implemented in this demo.');
    });
});



document.addEventListener('DOMContentLoaded', () => {
    const helpLink = document.getElementById('help-link');
    const helpSection = document.getElementById('help-section');
    const termsLink = document.getElementById('terms-link');
    const termsSection = document.getElementById('terms-section');

    helpLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleSection(helpSection);
    });

    termsLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleSection(termsSection);
    });

    function toggleSection(section) {
        if (section.style.display === 'none') {
            section.style.display = 'block';
        } else {
            section.style.display = 'none';
        }
    }
});



document.getElementById('submit-problem').addEventListener('click', function() {
    var problemText = document.getElementById('problem-text').value;
    if (problemText.trim() !== '') {
        var chatBox = document.getElementById('chat-box');
        var newMessage = document.createElement('div');
        newMessage.className = 'chat-message';
        newMessage.textContent = problemText;
        chatBox.appendChild(newMessage);
        document.getElementById('problem-text').value = '';
    }
});
