lucide.createIcons();

document.getElementById("done-btn").onclick = function () {
    document.getElementById("main-task").style.display = "none";
    document.getElementById("overdue-item").style.display = "none";
    document.getElementById("overdue-num").innerText = "0";
    document.getElementById("overdue-num").classList.remove("red");
};

function toggleAudio() {
    let label = document.getElementById("audio-label");
    if (label.innerText === "اسمع الملخص الصوتي") {
        label.innerText = "جاري تشغيل الملخص...";
    } else {
        label.innerText = "اسمع الملخص الصوتي";
    }
}

document.getElementById("audio-text-btn").onclick = toggleAudio;
document.getElementById("audio-btn").onclick = toggleAudio;

function addTask() {
    let input = document.getElementById("task-input");
    if (input.value.trim() === "") return;

    let list = document.getElementById("today-list");
    list.innerHTML += `
        <div class="item-card">
            <div class="item-right">
                <div class="icon-circle">
                    <i data-lucide="file-text" class="icon-md"></i>
                </div>
                <div>
                    <h4>${input.value}</h4>
                    <p>تمت الإضافة الآن</p>
                </div>
            </div>
            <i data-lucide="chevron-left" class="arrow-icon"></i>
        </div>
    `;

    lucide.createIcons();

    let count = Number(document.getElementById("today-num").innerText) + 1;
    document.getElementById("today-num").innerText = count;
    document.getElementById("today-count").innerText = count;
    input.value = "";
}

document.getElementById("add-btn").onclick = addTask;
document.getElementById("task-input").onkeypress = function (e) {
    if (e.key === "Enter") addTask();
};

