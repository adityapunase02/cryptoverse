import React from 'react'
import { useState, useEffect, useCallback } from 'react'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import { cachedGet, errorMessage } from './api'
import Header from './Header'
import { Link } from 'react-router-dom'
import './Exchanges.css'
import './Res.css'
const Coins = () => {
  const [loading, setLoading]=useState(true)
  const[coins, setCoins]=useState([])
  const [currency, setCurrency]=useState('usd')
  const [search, setSearch]=useState('')
  const [error, setError]=useState('')
  const currencySymbol = currency ==='inr' ? '₹': '$'

  const getCoinsData = useCallback(async (force = false) => {
    setError('')
    try {
      const data = await cachedGet(`/coins/markets?vs_currency=${currency}`, { force })
      setCoins(data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [currency])

  useEffect(()=>{
    getCoinsData()
  },[getCoinsData])

  return (
    <>
      {
        loading? <Loader/> : <>
         <Header/>
           <div className="search-bar">
            <input type="text"
            placeholder='Search Your Coins '
            onChange={(e)=>setSearch(e.target.value)}


            />
           </div>
           <div className='btns' >
             <button onClick={()=>setCurrency('inr')} >inr</button>
             <button onClick={()=>setCurrency('usd')}>usd</button>
           </div>
          {
            error ? <ErrorMessage message={error} onRetry={() => getCoinsData(true)} /> :
            coins.filter((data)=>
              data.name.toLowerCase().includes(search.toLowerCase())
            ).map((coindata, i)=>{
              return(
              <CoinCard key={coindata.id} coindata={coindata} id={coindata.id}  i={i} currencySymbol={currencySymbol}  />
              )
            })
          }
        </>
      }
    </>
  )
}

const  CoinCard=({coindata, currencySymbol, id})=>{
  const change = coindata.price_change_percentage_24h ?? 0
  const profit = change > 0
  return(
   <Link to={`/coins/${id}`} style={{color:"white", textDecoration:'none'}} >
          <div className='ex-cards'>
    <div className="image">
      <img height={"80px"} src={coindata.image} alt="" />
    </div>
    <div className="name">
        {coindata.name}
    </div>
    <div className="price">
        {currencySymbol} {coindata.current_price?.toFixed(0)}
    </div>
    <div style={profit? {color:"green"} : {color:"red"}} className="rank">
         {profit ? "+" + change.toFixed(2): change.toFixed(2)}
    </div>
 </div>
   </Link>

  )
}

export default Coins
