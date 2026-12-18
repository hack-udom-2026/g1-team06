const input = document.getElementById("new-homework");
const addButton = document.getElementById("add-button");
const list = document.getElementById("homework-list");

let homework = [
  "การบ้านวิชาคณิตศาสตร์",
  "การบ้านวิชาภาษาไทย",
  "การบ้านวิชาวิทยาศาสตร์"
];

function render() {
  list.innerHTML = "";
  homework.forEach((title, index) => {
    const item = document.createElement("li");
    item.className = "homework-item";

    const text = document.createElement("span");
    text.textContent = title;

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "แก้ไข";
    edit.onclick = () => {
      const newTitle = prompt("แก้ไขการบ้าน", title);
      if (newTitle && newTitle.trim()) {
        homework[index] = newTitle.trim();
        render();
      }
    };

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "ลบ";
    remove.onclick = () => {
      homework.splice(index, 1);
      render();
    };

    item.append(text, edit, remove);
    list.append(item);
  });
}

addButton.onclick = () => {
  const title = input.value.trim();
  if (title) {
    homework.push(title);
    input.value = "";
    render();
  }
};

render();
