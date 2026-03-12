// Show page function
function showPage(page){
    ["reportPage","trackPage","adminPage"].forEach(p => document.getElementById(p).classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");
}

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}

// GENERATE REPORT ID
function generateID(){
    return "REP-" + Math.floor(Math.random()*1000000);
}

// SUBMIT REPORT
document.getElementById("reportForm").addEventListener("submit",function(e){
    e.preventDefault();

    const id = generateID();

    const report = {
        id:id,
        type:type.value,
        location:location.value,
        date:date.value,
        desc:desc.value,
        status:"Pending"
    };

    localStorage.setItem(id, JSON.stringify(report));

    // CREATE TRACK LINK
    const link = `?report=${id}`;

    successBox.innerHTML =
    `<div class='success'>
    Report submitted successfully.<br>
    Your Report ID: <b>${id}</b><br><br>
    <a href="${link}">Click here to view your report</a>
    </div>`;

    reportForm.reset();
});


// TRACK REPORT
function trackReport(){
    let id = document.getElementById("trackID").value;
    displayReport(id);
}


// DISPLAY REPORT FUNCTION
function displayReport(id){
    let data = localStorage.getItem(id);

    if(!data){
        trackResult.innerHTML="Report not found.";
        return;
    }

    data = JSON.parse(data);

    trackResult.innerHTML =
    `<div class='report'>
    <p><b>ID:</b> ${data.id}</p>
    <p><b>Type:</b> ${data.type}</p>
    <p><b>Location:</b> ${data.location}</p>
    <p><b>Date:</b> ${data.date}</p>
    <p><b>Description:</b> ${data.desc}</p>
    <p><b>Status:</b> ${data.status}</p>

    <button onclick="editReport('${data.id}')">Edit</button>
    <button onclick="deleteReport('${data.id}')">Delete</button>
    </div>`;
}


// AUTO OPEN REPORT FROM LINK
window.onload = function(){

    const params = new URLSearchParams(window.location.search);
    const reportID = params.get("report");

    if(reportID){
        showPage("trackPage");
        displayReport(reportID);
    }else{
        showPage("reportPage");
    }

};