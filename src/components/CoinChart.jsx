import React,{useState, useEffect, useCallback} from 'react'
import { useParams } from 'react-router-dom'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import { cachedGet, errorMessage } from './api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
const CoinChart = ({currency}) => {
    const [chartData, setChartData]=useState([])
    const [error, setError]=useState('')
    const { id} = useParams()
    const [days, setDays]=useState(1)

    const CoinChartData = useCallback(async (force = false) => {
        setError('')
        try {
            const data = await cachedGet(`/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`, { force })
            setChartData(data.prices)
        } catch (err) {
            setError(errorMessage(err))
        }
    }, [currency, id, days])

    useEffect(()=>{
        CoinChartData()
    },[CoinChartData])

  const myData = {
    labels: chartData.map((value)=>{
     const date = new Date(value[0])
     const time =
     date.getHours()> 12
     ? `${date.getHours() -12} : ${date.getMinutes()} PM`
     : `${date.getHours()} : ${date.getMinutes()} AM`
      return days===1 ? time : date.toLocaleDateString()
    }),
    datasets:[
        {
            label: ` Price in Past Days ${days} in ${currency} `,
            data: chartData.map((value)=>value[1]),
            borderColor: 'orange',
            borderWidth: '3'
        }
    ]

  }




  return (
     <>
     {
      error ? (
        <div style={{ width: '60rem', maxWidth: '100%' }}>
          <ErrorMessage message={error} onRetry={() => CoinChartData(true)} />
        </div>
      ) :
      chartData.length === 0 ? ( <Loader/>) : (

        <div>
        <Line data={myData} options={{
          elements:{
              point:{
                  radius:1,
              }
          }
        }} style={{marginTop:"5rem", width:"60rem"}} />

  <div className='btn' style={{marginTop:"30px"}}>
               <button onClick={()=>setDays(1)} >24 hours</button>
               <button onClick={()=>setDays(30)}>1 Month</button>
               <button onClick={()=>setDays(365)}>1 Year</button>
             </div>
      </div>
      )
     }
     </>
  )
}

export default CoinChart
