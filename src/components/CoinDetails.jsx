import React from 'react'
import { useEffect, useState, useCallback } from 'react'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import Header from './Header'
import { cachedGet, errorMessage } from './api'
import { useParams } from 'react-router-dom'
import './coinDetail.css'
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi"
import { IoPulseOutline } from "react-icons/io5"
import CoinChart from './CoinChart'

const CoinDetails = () => {
  const [coin, setCoin]=useState(null)
  const [loading, setLoading]=useState(true)
  const [error, setError]=useState('')
  const {id} = useParams()
  const [currency, setCurrency]=useState('inr')
  const currencySymbol = currency ==='inr' ? '₹': '$'
  const profit = coin?.market_data?.price_change_percentage_24h > 0

  const getCoin = useCallback(async (force = false) => {
    setLoading(true)
    setError('')
    try {
      // only the fields this page shows, which keeps the response small
      const data = await cachedGet(`/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`, { force })
      setCoin(data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(()=>{
    getCoin()
  },[getCoin])

  if (loading) return <Loader/>

  if (error || !coin) {
    return (
      <>
        <Header/>
        <div style={{ paddingTop: '4rem' }}>
          <ErrorMessage message={error || 'Coin not found.'} onRetry={() => getCoin(true)} />
        </div>
      </>
    )
  }

  return (
         <div className=' coin-detail'  >
           <div className='coin-info'>
           <div className='btn'>
             <button onClick={()=>setCurrency('inr')} >inr</button>
             <button onClick={()=>setCurrency('usd')}>usd</button>
           </div>
              <div className="time">
              {coin.last_updated}
              </div>
              <div className="coin-image">
                <img height={"150px"} src={coin.image?.large} alt="" />
              </div>
              <div className="coin-name">
              {coin.name}
              </div>
              <div className="coin-price">
             {currencySymbol}  {coin.market_data?.current_price?.[currency]}
              </div>
              <div className="coin-profit">
              {profit ? <BiSolidUpArrow color='green' /> : <BiSolidDownArrow color='red' />  }
                {coin.market_data?.price_change_percentage_24h} %
              </div>
              <div className='market-rank'>
                <IoPulseOutline color='orange' />
               #{coin.market_cap_rank}
              </div>
              <div className='coin-desc'>
                <p>     {coin.description?.en?.split('.')[0]} </p>
        </div>
           </div>
            <CoinChart currency={currency} />
         </div>
  )
}

export default CoinDetails
