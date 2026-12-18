function Projects() {

    return (
        <section id="projects" className="projects">
            <div className="projects-content">
                <h2>My Projects</h2>
                <p className="projects-description">
                    Here are some of the projects I've worked on to improve my development skills and build practical software solutions.
                </p>
                <div className="projects-container">
                    <div className="project-card">
                        <h3>Urban Bites</h3>
                        <p className="project-type">Restaurant Menu Management System</p>
                        <p>A web application that helps restaurant administrators manage menu items by adding, updating, viewing, and deleting food records.</p>
                        <div className="project-tech">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>Mongoose</span>
                        </div>
                        <p className="project-status completed">Completed</p>
                        <div className="project-links">
                            <a href="https://github.com/ISHVARNITHA/Restaurant-Menu-Management" target="_blank" rel="noopener noreferrer"><i className="bi bi-github"></i> View Code</a>
                        </div>
                    </div>

                    <div className="project-card">
                        <h3>SmartStock</h3>
                        <p className="project-type">Retail Billing and Inventory Management System</p>
                        <p>A retail management application designed to manage products, track inventory, and generate customer bills efficiently.</p>
                        <div className="project-tech">
                            <span>React.js</span>
                            <span>Java</span>
                            <span>Spring Boot</span>
                            <span>MySQL</span>
                            <span>Spring Security</span>
                            <span>JWT</span>
                        </div>
                        <p className="project-status in-progress">In Progress</p>
                    </div>

                    <div className="project-card">
                        <h3>Threadly</h3>
                        <p className="project-type">
                            E-Commerce Application
                        </p>
                        <p>An E-commerce application that allows customers to browse products, select sizes, manage shopping carts, and place orders, with admin product management features.</p>
                        <div className="project-tech">
                            <span>React.js</span>
                            <span>Java</span>
                            <span>Spring Boot</span>
                            <span>PostgreSQL</span>
                            <span>Spring Security</span>
                            <span>JWT</span>
                        </div>
                        <p className="project-status in-progress">In Progress</p>
                    </div>

                </div>
            </div>
        </section>
    );

}

export default Projects;