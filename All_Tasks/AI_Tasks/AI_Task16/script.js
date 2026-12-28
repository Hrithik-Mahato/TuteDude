// 1. Each object stores one student's details.
const students = [
  { name: "Aarav Sharma", marks: 92, class: "10 A", address: "Adyar, Chennai" },
  { name: "Priya Nair", marks: 87, class: "10 B", address: "Guindy, Chennai" },
  { name: "Kabir Das", marks: 79, class: "9 A", address: "Velachery, Chennai" },
  { name: "Ananya Sharma", marks: 95, class: "9 B", address: "Perungudi, Chennai" },
  { name: "Rohan Kumar", marks: 84, class: "10 A", address: "Mylapore, Chennai" },
  { name: "Meera Iyer", marks: 91, class: "10 B", address: "T. Nagar, Chennai" }
];

const search = document.getElementById("search");
const cards = document.getElementById("cards");
const count = document.getElementById("count");

const template = document.getElementById("student-template");

// 2. Copy the HTML card once for each student.
function renderStudents(list) {
  const studentCards = list.map(function (student) {
    const card = template.content.querySelector("article").cloneNode(true);
    const [first, last] = student.name.split(" ");
    const initials = first[0] + (last ? last[0] : "");

    // Search inside this copy so only this student's card changes.
    card.querySelector(".avatar").textContent = initials;
    card.querySelector(".name").textContent = student.name;
    card.querySelector(".marks").textContent = student.marks;
    card.querySelector(".student-class").textContent = student.class;
    card.querySelector(".address").textContent = student.address;

    return card;
  });

  // Replace old results with the new cards.
  cards.replaceChildren(...studentCards);
  count.textContent = list.length === 0
    ? "No students found. Try another name."
    : `Showing ${list.length} of ${students.length} students`;
}

// 3. Show all records when the page opens.
renderStudents(students);

// 4. Search the original array every time the text changes.
search.addEventListener("input", function () {
  const query = search.value.trim().toLowerCase();

  const matches = students.filter(function (student) {
    return student.name.toLowerCase().includes(query);
  });

  renderStudents(matches);
});
