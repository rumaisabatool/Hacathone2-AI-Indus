// Firebase Configuration (Replace with your own keys)
const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// 1. Auth Functions
function handleSignup() {
    let email = document.getElementById('email').value;
    let pass = document.getElementById('password').value;
    auth.createUserWithEmailAndPassword(email, pass)
        .then(() => alert("Account Created Successfully!"))
        .catch(err => alert(err.message));
}

function handleLogin() {
    let email = document.getElementById('email').value;
    let pass = document.getElementById('password').value;
    auth.signInWithEmailAndPassword(email, pass)
        .then(() => window.location.href = "dashboard.html")
        .catch(err => alert(err.message));
}

function logout() {
    auth.signOut().then(() => window.location.href = "index.html");
}

// 2. Lost and Found Logic
function saveLostFound() {
    const title = document.getElementById('itemTitle').value;
    const desc = document.getElementById('itemDesc').value;
    
    if(!title || !desc) return alert("Please fill all fields");

    db.collection("lost_found").add({
        title: title,
        desc: desc,
        status: "Pending",
        createdAt: new Date().toISOString()
    }).then(() => {
        alert("Reported!");
        location.reload();
    });
}

// 3. Complaint Logic
function saveComplaint() {
    const cat = document.getElementById('compCategory').value;
    const desc = document.getElementById('compDesc').value;
    
    db.collection("complaints").add({
        category: cat,
        description: desc,
        status: "In Progress"
    }).then(() => alert("Complaint Registered!"));
}

// 4. Volunteer Logic
function saveVolunteer() {
    const name = document.getElementById('vName').value;
    const event = document.getElementById('vEvent').value;
    
    db.collection("volunteers").add({
        name: name,
        event: event
    }).then(() => alert("Registered as Volunteer!"));
}