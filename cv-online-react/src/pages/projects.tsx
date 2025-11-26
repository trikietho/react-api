function projects() {
    return (
        <>
        <div className="projects">
        {/*-- Bao gồm timeline, tên dự án, mô tả ngắn, công nghệ sử dụng, liên kết demo và github */}
            <div className="project">
            <div className="project-timeline">12/2024 - 05/2025</div>
                <h4 className="project-title">Dự án 1</h4>
            <div className="project-description">Mô tả ngắn về dự án 1</div>
            <div className="project-tech">Công nghệ sử dụng: HTML, CSS, JavaScript</div>
            <div className="project-links">
            <a href="#" className="project-demo">Demo</a>
            <a href="#" className="project-github">GitHub</a>
        </div>
        </div>
        <div className="project">
        <div className="project-timeline">06/2025 - 11/2025</div>
            <h4 className="project-title">Dự án 2</h4>
        <div className="project-description">Mô tả ngắn về dự án 2</div>
        <div className="project-tech">Công nghệ sử dụng: React, Node.js</div>
        <div className="project-links">
        <a href="#" className="project-demo">Demo</a>
        <a href="#" className="project-github">GitHub</a>
        </div>
        </div>
        </div>
        </>
    )
}
export default projects;