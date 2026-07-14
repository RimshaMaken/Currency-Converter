import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
  const [data, setData] = useState({})
  
  useEffect(() => {
    if (!currency) return
    
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency.toLowerCase()}.json`)
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then(data => {
        // The data structure might be different
        const currencyData = data[currency.toLowerCase()]
        setData(currencyData || {})
      })
      .catch(err => {
        console.error('Error:', err)
        setData({})
      })
  }, [currency])
  
  return data
}

export default useCurrencyInfo