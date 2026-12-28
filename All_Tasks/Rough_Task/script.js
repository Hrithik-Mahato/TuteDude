const boxes=document.querySelectorAll(".box");

boxes.forEach(function (box){
    box.addEventListener("click", function(){
        const color=box.dataset.color;
        box.style.backgroundColor=color;
        box.classList.add("filled");

        if(color==="blue" || color==="green"){
            box.style.color="white";
        }else{
            box.style.color="black";
        }
    });
});

const form=document.getElementById("greeting-form");
const nameInput=document.getElementById("name");
const greeting=document.getElementById("greeting");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const name=nameInput.value.trim();

    if(name===""){
        greeting.textContent="Hello";
    }else{
        greeting.textContent="Hello, "+name;
    }
});
