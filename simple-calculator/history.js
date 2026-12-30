const historyListEl = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history");
const STORAGE_KEY = "team_calc_history";

function loadHistory() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveHistory(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function renderHistory() {
    const items = loadHistory();
    historyListEl.innerHTML = "";

    if (items.length === 0) {
        const empty = document.createElement("li");
        empty.style.color = "#9ca3af";
        empty.textContent = "No calculations yet";
        historyListEl.appendChild(empty);
        return;
    }

    items.forEach(({ expression, result }) => {
        const li = document.createElement("li");
        const exprSpan = document.createElement("span");
        exprSpan.textContent = expression;
        exprSpan.style.color = "#9ca3af";

        const resSpan = document.createElement("strong");
        resSpan.textContent = `= ${result}`;

        li.appendChild(exprSpan);
        li.appendChild(resSpan);
        historyListEl.appendChild(li);
    });
}

window.addHistoryEntry = function (expression, result) {
    const items = loadHistory();
    items.unshift({ expression, result });
    saveHistory(items.slice(0, 15));
    renderHistory();
};

clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderHistory();
});

renderHistory();