const form = document.getElementById("expense-form");
const expensesDiv = document.getElementById("expenses");
const totalAmount = document.getElementById("totalAmount");
let expenses = [];
let total = 0;

// Charger les données sauvegardées 
if (localStorage.getItem("expenses")) { 
    expenses = JSON.parse(localStorage.getItem("expenses")); 
    afficherDepenses();
    calculerTotal(); 
}

form.addEventListener("submit", function(event){
    event.preventDefault();  

    let name = document.getElementById("name").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
     
   
    const expense = ({name ,amount , type});
    expenses.push(expense);

    afficherDepenses();
    sauvegarder();
    calculerTotal();
    form.reset();
    
});
    
    //afficher les dépenses
    function afficherDepenses(){
        expensesDiv.innerHTML="";
        
        expenses.forEach((exp, index) => {
            let  typeClass = "";

            if (exp.type==="Alimentation"){
                typeClass = "alimentation";
            }
            else if (exp.type==="Transport"){
                typeClass = "transport";
            }
            else if (exp.type==="Loisirs"){
                typeClass = "loisirs";
            }else 
                typeClass = "autre";

            const div = document.createElement("div");
            div.classList.add("card",typeClass);
          
            div.innerHTML = `
            <span><strong>${exp.name}</strong></span><br>
            ${exp.amount.toFixed(3)} DT - ${exp.type} 
            <button onclick="supprimer(${index})">X</button>`;
            
        
            expensesDiv.appendChild(div);
        });
    }
    //sauvegarder
    function sauvegarder(){
        localStorage.setItem("expenses",JSON.stringify(expenses));
        
    }
      //calcul total
    function calculerTotal(){
        total = expenses.reduce((acc, exp) => acc + exp.amount, 0); 
        totalAmount.textContent = total.toFixed(3) + " DT"; 
    }
       
    //suppression & interactions
    function supprimer(index){
        if (confirm("Supprimer cette dépense ?")){
            expenses.splice(index,1);
            sauvegarder();
            afficherDepenses();
            calculerTotal();
            }
    }
    window.supprimer = supprimer;
   
    

    
