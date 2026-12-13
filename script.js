// Selecting HTML elements

const form = document.getElementById("applicationForm");

const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");
const skillsInput = document.getElementById("skills");
const jobLinkInput = document.getElementById("jobLink");

const applicationList = document.getElementById("applicationList");
const skillList = document.getElementById("skillList");

const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");

const message = document.getElementById("message");
const resultCount = document.getElementById("resultCount");
const sampleBtn = document.getElementById("sampleBtn");

const totalCount = document.getElementById("totalCount");
const savedCount = document.getElementById("savedCount");
const appliedCount = document.getElementById("appliedCount");
const interviewCount = document.getElementById("interviewCount");


// Store applications

let applications = [];

const storageKey = "placement-prep-applications";


// Display messages

function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;

}


// Convert skills into an array

function getSkills(text) {

    let skills = text.split(",");

    let finalSkills = [];

    for (let i = 0; i < skills.length; i++) {

        let skill = skills[i].trim().toLowerCase();

        if (skill !== "" && !finalSkills.includes(skill)) {

            finalSkills.push(skill);

        }

    }

    return finalSkills;

}


// Check job posting links

function checkLink(link) {

    try {

        let url = new URL(link);

        if (url.protocol === "https:" || url.protocol === "http:") {

            return true;

        }

    } catch {

        return false;

    }

    return false;

}


// Load applications from localStorage

function loadApplications() {

    try {

        let data = localStorage.getItem(storageKey);

        if (data !== null) {

            let savedData = JSON.parse(data);

            if (Array.isArray(savedData)) {

                for (let i = 0; i < savedData.length; i++) {

                    let job = savedData[i];

                    if (!job || typeof job.company !== "string"
                        || typeof job.role !== "string") {

                        continue;

                    }

                    if (!Array.isArray(job.skills)) {

                        job.skills = [];

                    }

                    job.skills = getSkills(job.skills.join(","));

                    if (!["Saved", "Applied", "Interview"].includes(job.status)) {

                        job.status = "Saved";

                    }

                    applications.push(job);

                }

            }

        }

    } catch {

        showMessage("Unable to load saved applications.", "red");

    }

}


// Save applications

function saveApplications() {

    try {

        let data = JSON.stringify(applications);

        localStorage.setItem(storageKey, data);

    } catch {

        showMessage("Unable to save data in this browser.", "red");

    }

}


// Add new application

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let company = companyInput.value.trim();

    let role = roleInput.value.trim();

    let status = statusInput.value;

    let skills = getSkills(skillsInput.value);

    let link = jobLinkInput.value.trim();

    if (company === "" || role === "") {

        showMessage("Please fill all required fields.", "red");

        return;

    }

    if (link !== "" && !checkLink(link)) {

        showMessage("Please enter a valid website link.", "red");

        return;

    }

    let application = {

        company: company,
        role: role,
        status: status,
        skills: skills,
        link: link

    };

    applications.push(application);

    showMessage("Application added successfully!", "green");

    saveApplications();

    updateDashboard();

    form.reset();

    companyInput.focus();

});


// Display applications

function displayApplications() {

    applicationList.innerHTML = "";

    let searchValue = searchInput.value.trim().toLowerCase();

    let filterValue = filterInput.value;

    let count = 0;

    for (let i = 0; i < applications.length; i++) {

        let job = applications[i];

        let companyName = job.company.toLowerCase();

        let matchCompany = companyName.includes(searchValue);

        let matchStatus = filterValue === "All"
            || job.status === filterValue;

        if (matchCompany && matchStatus) {

            count++;

            let card = document.createElement("div");

            card.className = "job-card";

            let jobInfo = document.createElement("div");

            jobInfo.className = "job-info";

            let heading = document.createElement("h3");

            heading.textContent = job.role + " at " + job.company;

            let status = document.createElement("span");

            status.textContent = job.status;

            status.className = "status " + job.status;

            let skills = document.createElement("p");

            skills.textContent = "Skills: " + job.skills.join(", ");

            jobInfo.appendChild(heading);

            jobInfo.appendChild(status);

            jobInfo.appendChild(skills);

            if (job.link && checkLink(job.link)) {

                let link = document.createElement("a");

                link.href = job.link;

                link.textContent = "View Job";

                link.target = "_blank";

                link.rel = "noopener noreferrer";

                jobInfo.appendChild(link);

            }

            let deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";

            deleteBtn.className = "delete-btn";

            deleteBtn.addEventListener("click", function () {

                deleteApplication(i);

            });

            card.appendChild(jobInfo);

            card.appendChild(deleteBtn);

            applicationList.appendChild(card);

        }

    }

    resultCount.textContent = "Showing " + count +
        " of " + applications.length + " applications";

    if (count === 0) {

        applicationList.textContent = "No applications found.";

    }

}


// Delete application

function deleteApplication(index) {

    let answer = confirm("Do you want to delete this application?");

    if (answer === true) {

        applications.splice(index, 1);

        showMessage("Application deleted successfully.", "green");

        saveApplications();

        updateDashboard();

    }

}


// Update overview cards

function updateCount() {

    let saved = 0;

    let applied = 0;

    let interview = 0;

    for (let i = 0; i < applications.length; i++) {

        let job = applications[i];

        if (job.status === "Saved") {

            saved++;

        } else if (job.status === "Applied") {

            applied++;

        } else if (job.status === "Interview") {

            interview++;

        }

    }

    totalCount.textContent = applications.length;

    savedCount.textContent = saved;

    appliedCount.textContent = applied;

    interviewCount.textContent = interview;

}


// Count required skills

function displaySkills() {

    skillList.innerHTML = "";

    let skillCount = new Map();

    for (let i = 0; i < applications.length; i++) {

        let skills = applications[i].skills;

        for (let j = 0; j < skills.length; j++) {

            let skill = skills[j];

            if (skillCount.has(skill)) {

                let count = skillCount.get(skill);

                skillCount.set(skill, count + 1);

            } else {

                skillCount.set(skill, 1);

            }

        }

    }

    let skillArray = Array.from(skillCount);

    skillArray.sort(function (a, b) {

        return b[1] - a[1];

    });

    for (let i = 0; i < skillArray.length; i++) {

        let skillName = skillArray[i][0];

        let count = skillArray[i][1];

        let item = document.createElement("li");

        item.textContent = skillName.toUpperCase() + " - " + count;

        skillList.appendChild(item);

    }

    if (skillArray.length === 0) {

        skillList.textContent = "No skills added yet.";

    }

}


// Search company

searchInput.addEventListener("input", function () {

    displayApplications();

});


// Filter applications

filterInput.addEventListener("change", function () {

    displayApplications();

});


// Load sample data

sampleBtn.addEventListener("click", async function () {

    sampleBtn.disabled = true;

    try {

        let response = await fetch("samples.json");

        if (!response.ok) {

            throw new Error("File not found");

        }

        let data = await response.json();

        let added = 0;

        for (let i = 0; i < data.length; i++) {

            let sample = data[i];

            let exists = false;

            for (let j = 0; j < applications.length; j++) {

                let job = applications[j];

                if (job.company.toLowerCase() === sample.company.toLowerCase()
                    && job.role.toLowerCase() === sample.role.toLowerCase()) {

                    exists = true;

                    break;

                }

            }

            if (exists === false) {

                sample.skills = getSkills(sample.skills.join(","));

                applications.push(sample);

                added++;

            }

        }

        if (added > 0) {

            showMessage("Sample data loaded successfully.", "green");

        } else {

            showMessage("Sample data already exists.", "teal");

        }

        saveApplications();

        updateDashboard();

    } catch {

        showMessage("Unable to load sample data. Use Live Server.", "red");

    } finally {

        sampleBtn.disabled = false;

    }

});


// Update all dashboard sections

function updateDashboard() {

    displayApplications();

    updateCount();

    displaySkills();

}


// Run when the website opens

loadApplications();

updateDashboard();