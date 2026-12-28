const students = [
      { name: "Aadam Batte", marks: 92, class: "10 A", address: "Milan, Nhennai" },
      { name: "Cati Dollw", marks: 87, class: "10 B", address: "Otawa, Pnnai" },
      { name: "Earny Fisher", marks: 79, class: "9 A", address: "Qelachery, Rhelter" },
      { name: "Gorge Hemler", marks: 95, class: "9 B", address: "Serungudi, Theran" },
      { name: "Irish Jakup", marks: 84, class: "10 A", address: "Utopia, Vanity" },
      { name: "Kaili Lorem", marks: 91, class: "10 B", address: "Warelly, Xandar" }
    ];
const search = document.getElementById("search");
const cards = document.getElementById("cards");
const template=document.getElementById("student-card-temp")


function renderStudents(list){
    const studentCards=list.map(function(student){
        const contentOfstudent = template.content;
        const article = contentOfstudent.querySelector("article");
        const card = article.cloneNode(true);

        card.querySelector(".name").textContent=student.name;
        card.querySelector(".marks").textContent = student.marks;
        card.querySelector(".student-class").textContent = student.class;
        card.querySelector(".address").textContent = student.address;

        return card;
    });
    cards.replaceChildren(...studentCards);
}
renderStudents(students);

search.addEventListener("input", function(){
    const query=search.value.trim().toLowerCase();
    const matches=students.filter(function (students){
        return students.name.toLowerCase().includes(query);
    });
    renderStudents(matches);
});