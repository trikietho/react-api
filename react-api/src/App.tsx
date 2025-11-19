import { useState } from 'react';
import './App.css'
import axios from 'axios'
import './style.scss'

async function  getRandomCallUrl () {
  const response = await axios.get('https://api.waifu.pics/sfw/waifu')
  return response.data.url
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
