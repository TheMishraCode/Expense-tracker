let balance = document.getElementById("balance")
let incomeAmount = document.getElementById('income-amount')
let expenseAmount = document.getElementById('expense-amount')
let transactionList = document.getElementById('transaction-list')
let formContainer = document.querySelector(".form-container")
let transactionForm = document.querySelector(".transaction-form")
let description = document.getElementById("description")
let amount = document.getElementById("amount")
let incomeBtn = document.getElementById("income-btn")
let expenseBtn = document.getElementById("expense-btn")
let darkTheme = document.querySelector(".dark-theme")

darkTheme.addEventListener("click", ()=> {
  document.body.classList.toggle("dark-mode")
  const isDark = document.body.classList.contains("dark-mode")
  darkTheme.setAttribute("data-tooltip", 
    isDark? "Disable dark mode" : "Enable dark mode")

    localStorage.setItem("theme", isDark? "dark-mode" : "light-mode")
})
if(localStorage.getItem("theme")==="dark-mode"){
  document.body.classList.add("dark-mode")
  darkTheme.setAttribute("data-tooltip", "Disable dark mode")
}

let transactions = JSON.parse(localStorage.getItem("transactions")) || []


transactionForm.addEventListener("submit", (e)=>{
  e.preventDefault()
  const btn = document.activeElement.id
  if(btn === "income-btn") addIncome()
  if(btn === "expense-btn") addExpense()

    updateSummary()
    displayTransactions()
})

function addExpense(){
  const descriptionVal = description.value.trim()
  const amountVal = Number(amount.value.trim())
  if(amountVal === 0){
    alert("Amount can't be zero")
    return  
  } 
  transactions.push({
    id: Date.now(),
    descriptionVal,
    amountVal : -amountVal
    
  })
    console.log(amountVal);

  localStorage.setItem("transactions", JSON.stringify(transactions))
  displayTransactions()
  updateSummary()
}

function addIncome(){
  const descriptionVal = description.value.trim()
  const amountVal = Number(amount.value.trim())
  if(amountVal === 0){
    alert("Amount can't be zero")
    return  
  } 
  transactions.push({
    id: Date.now(),
    descriptionVal,
    amountVal : amountVal
  })
  console.log(amountVal);
  
  localStorage.setItem("transactions", JSON.stringify(transactions))
  displayTransactions()
  updateSummary()
}



function updateSummary(){
const amounts =  transactions.map(transaction => transaction.amountVal)
const balanceVal = amounts.reduce((acc, item)=> acc + item, 0)
const incomeVal = amounts.filter(item => item > 0)
                        .reduce((acc, item )=> acc + item, 0)
const expenseVal = amounts.filter(item => item < 0)
                        .reduce((acc, item )=> acc + item, 0)
 balance.textContent = formatCurrency(balanceVal)
 incomeAmount.textContent = formatCurrency(incomeVal)
 expenseAmount.textContent = formatCurrency(Math.abs(expenseVal))
                        
}

function formatCurrency(number){
  const amount = new Intl.NumberFormat("en-IN", {
    style : "currency",
    currency : "INR",
    minimumFractionDigits : 2
  }).format(number)
  return amount;
}

// function formatCurrency(amount){
//   const number = Number(amount)
//   return number

// }

function displayTransactions(){
  transactionList.innerHTML = ""
  const sortedTransactions = [...transactions].reverse()
  sortedTransactions.forEach(transaction => {
    const transactionEl = createTransaction(transaction)
    transactionList.appendChild(transactionEl)
  })
}

function createTransaction(transaction){
  const li = document.createElement("li")
  li.classList.add("transaction")
  li.classList.add(`${transaction.amountVal > 0 ? "income" : "expense"}`)
  li.innerHTML = `
  <span>${transaction.descriptionVal}</span>
  <span>${formatCurrency(transaction.amountVal)}</span>
  <span class="delete-btn" onclick=removeTransaction(${transaction.id})>x</span>
  `
  return li;
}
 function removeTransaction(id){
   transactions = transactions.filter(transaction => transaction.id !== id)
    localStorage.setItem("transactions", JSON.stringify(transactions))
    displayTransactions()
    updateSummary()
 }

 displayTransactions()
 updateSummary()