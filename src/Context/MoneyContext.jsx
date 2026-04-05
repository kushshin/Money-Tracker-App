import React,{useState,useContext, createContext, useEffect} from 'react'
// import { financeData } from '../Data/DummyData'

const MoneyContext = createContext()


export const MoneyProvider = ({children}) => {
    const[role,setRole] = useState("admin")
    const[expIncome,setExpIncome] = useState(localStorage.getItem('transactions') ? JSON.parse(localStorage.getItem('transactions')) : [])
    const[theme,setTheme] = useState(() => {
    return localStorage.getItem('Theme') || 'light'
  })


 useEffect(()=>{
   if(theme === 'light'){
        document.body.style.backgroundColor = 'white'
        document.body.style.color = 'black'
      }
      if(theme === 'dark'){
        document.body.style.backgroundColor = 'black'
        document.body.style.color = 'white'
       
      }
localStorage.setItem('Theme',theme)
    },[theme])
   

    const handleTheme=()=>{
      setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
    }


   

    useEffect(()=>{
        localStorage.setItem('transactions',JSON.stringify(expIncome))
    },[expIncome])

  return (
    <MoneyContext.Provider value={{role,setRole,expIncome,setExpIncome,theme,handleTheme}}>
{children}
    </MoneyContext.Provider>
  )
}

export const useMoneytracker = () => useContext (MoneyContext)