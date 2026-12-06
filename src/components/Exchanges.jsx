import React, { useEffect, useState, useCallback } from 'react'
import Header from './Header'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import { cachedGet, errorMessage } from './api'
import './Exchanges.css'
import OurModel from './OurModel'
const Exchanges = () => {
  const [loading, setLoading]=useState(true)
  const[exchanges, setExchanges]=useState([])
  const [error, setError]=useState('')

  const getExchangesData = useCallback(async (force = false) => {
    setLoading(true)
    setError('')
    try {
      const data = await cachedGet('/exchanges', { force })
      setExchanges(data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(()=>{
    getExchangesData()
  },[getExchangesData])

  return (

   <>
     {
      loading ? <Loader/> : <>
       <Header/>
       {error ? (
         <div style={{ paddingTop: '4rem' }}>
           <ErrorMessage message={error} onRetry={() => getExchangesData(true)} />
         </div>
       ) : <>
       <OurModel/>
   <div>
     {
      exchanges.map((item,i)=>{
        return(
          <div key={i} className='ex-cards'>
          <div className="image">
            <img height={"80px"} src={item.image} alt="" />
          </div>
          <div className="name">
              {item.name}
          </div>
          <div className="price">
               {item.trade_volume_24h_btc?.toFixed(0)}
          </div>
          <div className="rank">
               {item.trust_score_rank}
          </div>
       </div>
        )
      })
     }
   </div>
       </>}
      </>
     }
   </>
  )
}

export default Exchanges
