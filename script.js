function showPage(pageId){
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
}

let expenses=[];
let totalAmount=0;
let weeklyAmount=0;
let weeklyBudget=0;
let categoryTotals = {};

const weekBudget =document.getElementById('weekly-budget')
const setBtn=document.getElementById('set-budget')
const categorySelect =document.getElementById('category-select')
const amountInput =document.getElementById('amount-input')
const dateInput =document.getElementById('date-input')
const addBtn =document.getElementById('add-btn')
const etableBody=document.getElementById('expense-tablebody')
const totAmt=document.getElementById('total-amount')
const weekExp =document.getElementById('weekly-expense')
const weekRem =document.getElementById('weekly-remaining')

const ctx = document.getElementById('categoryChart').getContext('2d');
let categoryChart = new Chart(ctx, {
    type: 'pie',
    data: {
    labels: [],
    datasets: [{
    label: 'Weekly Expenses',
    data: [],
    backgroundColor: [
        'rgba(255, 99, 132, 0.7)',
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(153, 102, 255, 0.7)',
        'rgba(255, 159, 64, 0.7)',
        'rgba(199, 199, 199, 0.7)',
        'rgba(0, 128, 0, 0.7)'
    ]
    }]
    },
    
options:{
    responsive: true,
}
});

function updateChart() {
    categoryChart.data.labels = Object.keys(categoryTotals);
    categoryChart.data.datasets[0].data = Object.values(categoryTotals);
    categoryChart.update();
}

setBtn.addEventListener('click',function(){
    weeklyBudget=Number(weekBudget.value)||0;
    updateSummary();
    alert("Weekly budget set!");
})


addBtn.addEventListener('click',function()
{
    const date=dateInput.value;
    const category=categorySelect.value;
    const amount=Number(amountInput.value);
    if(date==="")
    {
        alert('Please select a Date');
        return;
    }
    if(category ==="")
    {
        alert('Please select a category');
        return;
    }
    if(isNaN(amount)|| amount<=0)
    {
        alert('Please enter a valid amount');
        return;
    }
    const expense = { date, category, amount };
    expenses.push(expense);

    totalAmount += amount;
    totAmt.textContent = totalAmount;

    const today=new Date();
    const expenseDate=new Date(date);
    const diffDays=(today-expenseDate)/(1000*60*60*24);
    if(diffDays<=7)
    {
        weeklyAmount+=amount;
        categoryTotals[category] = (categoryTotals[category] || 0) + amount;
        updateChart();
    }
    updateSummary();

    const newRow = etableBody.insertRow();
    const datecell = newRow.insertCell();
    const catcell = newRow.insertCell();
    const amtcell = newRow.insertCell();
    const delcell = newRow.insertCell();

    datecell.textContent = expense.date;
    catcell.textContent = expense.category;
    amtcell.textContent = expense.amount;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.backgroundColor = "black";
    delBtn.style.color = "white";
    delBtn.style.border = "5px";
    delBtn.style.padding = "5px 10px";
    delBtn.style.cursor = "pointer";

    delcell.appendChild(delBtn);


delBtn.addEventListener("click", function () {

    totalAmount -= expense.amount;
    totAmt.textContent = totalAmount;
    const today = new Date();
    const expenseDate = new Date(expense.date);
    const diffDays = (today - expenseDate) / (1000 * 60 * 60 * 24);

    if (diffDays <= 7) {
        weeklyAmount -= expense.amount;
        categoryTotals[expense.category] -= expense.amount;
        if (categoryTotals[expense.category] <= 0){
            delete categoryTotals[expense.category];
        }
        updateChart();
    }
    updateSummary();
    etableBody.removeChild(newRow);
});
})

function updateSummary()
{
    weekExp.textContent=weeklyAmount;
    weekRem.textContent=weeklyBudget-weeklyAmount;
    if (weeklyBudget - weeklyAmount < 0) {
        weekRem.style.color="red";
    } 
    else {
        weekRem.style.color = "green";
    }
}