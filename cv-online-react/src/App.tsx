import React, { useState } from 'react'
import '../public/scss/style.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

function App() {
  const [isShowMore, setIsShowMore] = useState(false)
  function handleShowMore(){
    setIsShowMore(!isShowMore)
  }

    return (
    <>
    <nav>
        <ul className="nav">
            <li className="nav-item">
                <a href="#personal-info" className="nav-item-text active">
                    <FontAwesomeIcon className="icon" icon="fa-solid fa-user active"/>
                    <span>Thông tin</span>
                </a>
            </li>
            <li className="nav-item">
                <a href="#skills" className="nav-item-text ">
                    <FontAwesomeIcon  className="icon" icon="fa-solid fa-meteor active" />
                    <span>Kỹ năng</span>
                </a>
            </li>
            <li className="nav-item">
                <a href="#projects" className="nav-item-text ">
                    <FontAwesomeIcon className="icon" icon="fa-solid fa-list-check active"/>
                    <span>Dự án</span>
                </a>
            </li>
            <li className="nav-item">
                <a href="#" className="nav-item-text " onClick={()  => handleShowMore()}> 
                    <FontAwesomeIcon className="icon" icon="fa-solid fa-bars active"  />
                    <span>Xem thêm</span>
                </a>
            </li>
        </ul>
    </nav>
    <main id="main"></main>
    {isShowMore  &&
      (<div className="show-more active">
          <ul className="sm-container">
              <li><a href="#">Tải CV(EN)</a></li>
              <li><a href="#">Tải CV(VN)</a></li>
          </ul>
      </div>)
    }
    </>
    )
}

export default App
