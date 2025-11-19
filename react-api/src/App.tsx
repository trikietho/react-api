import { useState } from 'react';
import './App.css'
import axios from 'axios'
import './style.scss'

async function  getRandomCallUrl () {
  const apikey = 'live_AwT49tSy8R03R4C0vqf7cbCDvsVhcCNhfZeB2Q7hbEr3eOyPe71baR8kLSzS2qV3'
  const response = await axios.get('https://api.thecatapi.com/v1/images/search?api_key=YOUR_API_KEY' + apikey) 
  return response.data[0].url;
}

function App() {
  const [Url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleClick  = async () => {
    setIsLoading (true)
    setUrl(await getRandomCallUrl())
    //tắt ảnh trong 1 giây
    setTimeout(() => {
      setIsLoading(false)
    },1000);
  }
  return (
    <>
      <div>
        <button onClick={async () => handleClick() }>Click để lấy ảnh con mồn lèo</button>
      </div>
      <div>
        { Url && <img src={Url} alt="ảnh con mồn lèo" />}
      </div>
      {isLoading && <div className='Loading'>Loading...</div>}
    </>
  )
}

export default App
