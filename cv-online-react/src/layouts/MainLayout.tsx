import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

library.add(fas, far, fab)

function MainLayouts() {
    const [isShowMore, setIsShowMore] = useState(false)
    function handleShowMore(){
    setIsShowMore(!isShowMore)
}

    return (
    <>
    <nav>
        <ul className="nav">
        <li className="nav-item">
            <Link to="/" className="nav-item-text active">
                <FontAwesomeIcon className="icon" icon={['fas', 'user']} />
                <span>Thông tin</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link to="/skills" className="nav-item-text">
                <FontAwesomeIcon className="icon" icon={['fas', 'meteor']} />
                <span>Kỹ năng</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link to="/projects" className="nav-item-text">
            <FontAwesomeIcon className="icon" icon={['fas', 'list-check']} />
            <span>Dự án</span>
            </Link>
        </li>

        <li className="nav-item">
            <Link to="#" className="nav-item-text" onClick={handleShowMore}>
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
