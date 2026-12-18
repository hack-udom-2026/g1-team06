const input = document.getElementById("new-homework");
const addButton = document.getElementById("add-button");
const list = document.getElementById("homework-list");

let homework = [];

async function loadHomework() {
  const response = await fetch("/api/items");
  homework = await response.json();
  render();
}

function render() {
  list.innerHTML = "";
  homework.forEach((item) => {
    const row = document.createElement("li");
    row.className = "homework-item";

    const text = document.createElement("span");
    text.textContent = item.title;

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "แก้ไข";
    edit.onclick = async () => {
      const newTitle = prompt("แก้ไขการบ้าน", item.title);
      if (!newTitle || !newTitle.trim()) return;

      await fetch(`/api/items/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() })
      });
      await loadHomework();
    };

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "ลบ";
    remove.onclick = async () => {
      await fetch(`/api/items/${item.id}`, { method: "DELETE" });
      await loadHomework();
    };

    row.append(text, edit, remove);
    list.append(row);
  });
}

addButton.onclick = async () => {
  const title = input.value.trim();
  if (!title) return;

  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  input.value = "";
  await loadHomework();
};

loadHomework();
