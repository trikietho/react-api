import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'


library.add(fas, far, fab)

function MainLayouts() {
    const [isShowMore, setIsShowMore] = useState(false)

    useEffect(() => { 
        const path =  window.location.pathname;
        const routes = ["/", "/skills", "/projects"];
        const index = routes.indexOf(path);
        if (index !== -1) {
            activeLink(index);
        }
    }, [])

    function handleShowMore(){
    setIsShowMore(!isShowMore)

    
}
const originalList = [false, false, false]
const [listActiveLink, setListActiveLink] = useState([true, false, false]);
    function activeLink(i: number){
        originalList[i] = true;
        setListActiveLink(originalList);
    }


    return (
    <>
    <nav>
        <ul className="nav">
        <li className="nav-item">
            <Link onClick={() => activeLink(0)} to="/" 
            className={`nav-item-text ${listActiveLink[0] ? 'active' : ''}`}>
                <FontAwesomeIcon className="icon" icon={['fas', 'user']} />
                <span>Thông tin</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link onClick={() => activeLink(1)} to="/skills" 
            className={`nav-item-text ${listActiveLink[1] ? 'active' : ''}`}>
                <FontAwesomeIcon className="icon" icon={['fas', 'meteor']} />
                <span>Kỹ năng</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link onClick={() => activeLink(2)} to="/projects" 
            className={`nav-item-text ${listActiveLink[2] ? 'active' : ''}`}>
            <FontAwesomeIcon className="icon" icon={['fas', 'list-check']} />
            <span>Dự án</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link to="#" className="nav-item-text " onClick={handleShowMore}>
                <FontAwesomeIcon className="icon" icon={['fas', 'bars']} />
                <span>Xem thêm</span>
            </Link>
        </li>

        </ul>
    </nav>
    <main id="main">
        <Outlet />
    </main>
    {isShowMore  &&
    (
    <div className="show-more active">
        <ul className="sm-container">
            <li><Link to="#">Tải CV(EN)</Link></li>
            <li><Link to="#">Tải CV(VN)</Link></li>
        </ul>
    </div>
    )
    }
    </>
    )
}

export default MainLayouts
