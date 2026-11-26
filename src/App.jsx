
import { useState, useEffect } from 'react'
import './App.css'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'

function App() {

  // const [expenses, setExpenses] = useState([]) // main state variable with empty array that can store all expenses

   const [expenses, setExpenses] = useState(() => {
     const savedData = localStorage.getItem("exp")
     return savedData ? JSON.parse(savedData) : [];
   })


  useEffect(() => {
    localStorage.setItem("exp", JSON.stringify(expenses))
  }, [expenses])


  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense] )
  }

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0 )

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id != id))
  }
  
  return (
    
    <div className="app-container">

		<h1>💰 Mini Expense Tracker</h1>

    <ExpenseForm onAddExpense={addExpense} />

		<h3 className="total">Total Amount : ₹{totalExpenses.toFixed(2)} </h3>

		<h3 className="total">Total Expenses : {expenses.length} </h3>
    
    <ExpenseList expenses={expenses} onDelete={deleteExpense}  />
		
	</div>

  )
}

export default App
