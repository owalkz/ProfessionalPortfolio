import HeroImage from "./assets/profile-linked.jpg";
import ProfileVideo from "./assets/JoelOrie.mp4";
import FleetEaseImage from "./assets/truckImage.jpg";
import EduTechImage from "./assets/digitalClassroom.jpg";
import WaridiCakesImage from "./assets/cakes.jpg";

function App() {
  return (
    <div data-theme="forest">
      {/*Navbar*/}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a href="#Home">Home</a>
              </li>
              <li>
                <a href="#Projects">Projects</a>
              </li>
              {/* <li>
                <a>Blog</a>
              </li> */}
              <li>
                <a href="#Contact">Contact</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Joel Orie</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a href="#Home">Home</a>
            </li>
            <li>
              <a href="#Projects">Projects</a>
            </li>
            {/* <li>
              <a>Blog</a>
            </li> */}
            <li>
              <a href="#Contact">Contact</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn" href="#Contact">Contact Me</a>
        </div>
      </div>

      {/*Hero*/}
      <div className="hero bg-base-200 min-h-screen" id="Home">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src={HeroImage}
            className="sm:max-w-sm md:max-w-xl rounded-lg shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold">Joel Orie</h1>
            <h1 className="text-l font-bold text-accent">
              Software Developer & CyberSecurity Enthusiast
            </h1>
            <p className="py-6">
              Specializing in building secure, scalable web and mobile
              applications and exploring the depths of networking and
              cybersecurity.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>

      {/*Video*/}
      <div className="mockup-window bg-base-100 border border-base-300 pb-4 mx-1">
        <div className="grid place-content-center h-auto w-auto">
          <video
            src={ProfileVideo}
            controls="true"
            className="w-[95%] md:w-[90%] md:max-w-4xl mx-auto"
          ></video>
        </div>
      </div>

      {/*Projects*/}
      <div className="m-5" id="Projects">
        <h1 className="text-2xl text-primary font-bold text-center">
          My Projects
        </h1>
        <p className="text-center mb-10">
          A selection of my recent work, showcasing my skills and experience in
          web and mobile development.
        </p>
        <div className="flex gap-4 flex-row overflow-x-auto">
          <div className="card bg-base-100 w-96 shadow-sm min-w-[250px] md:min-w-[350px]">
            <figure>
              <img src={FleetEaseImage} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">FleetEase</h2>
              <p>An Intelligent Fleet Management system</p>
              <div className="card-actions">
                <button
                  className="btn btn-outline btn-secondary"
                  onClick={() =>
                    document.getElementById("my_modal_1").showModal()
                  }
                >
                  View More
                </button>
                <dialog id="my_modal_1" className="modal">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">FleetEase</h3>
                    <p className="py-4">
                      FleetEase is a fleet management system developed as a
                      final-year project to provide a cost-effective alternative
                      to traditional GPS-based tracking systems, which often
                      require expensive proprietary hardware that is
                      unaffordable for many small and medium-sized logistics
                      companies. The system leverages smartphones as the primary
                      tracking device, using built-in GPS sensors to record trip
                      data, monitor driver behavior, and provide real-time
                      location updates. Its architecture is built on the MERN
                      stack (MongoDB, Express.js, React/Vite, Node.js) for the
                      backend and web dashboard, with a Flutter-based mobile
                      application for drivers. The backend exposes RESTful APIs
                      that power both the mobile and web platforms, handling
                      trip management, vehicle maintenance logs, driver
                      assignments, and real-time updates. On the web dashboard,
                      managers can visualize trips with OpenStreetMap via
                      React-Leaflet, view animated routes, monitor events such
                      as speeding or harsh braking, and generate PDF-based
                      reports with charts for deeper insights. By replacing
                      costly GPS equipment with affordable smartphone-based
                      tracking, FleetEase lowers the barrier to entry for fleet
                      managers, while still offering modern features such as
                      predictive maintenance, live monitoring, and automated
                      reporting.
                    </p>
                  </div>
                  <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                  </form>
                </dialog>
                <button className="btn btn-primary">
                  <a
                    href="https://fleet-ease-web-dashboard.vercel.app/"
                    target="_blank"
                  >
                    Visit Website
                  </a>
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm min-w-[250px] md:min-w-[350px]">
            <figure>
              <img src={EduTechImage} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">EduTech</h2>
              <p>A Learning Management System with AI functionality</p>
              <div className="card-actions">
                <button
                  className="btn btn-outline btn-secondary"
                  onClick={() =>
                    document.getElementById("my_modal_2").showModal()
                  }
                >
                  View More
                </button>
                <dialog id="my_modal_2" className="modal">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">EduTech</h3>
                    <p className="py-4">
                      Personal Learning Platform with an AI Tutor was developed
                      using the MERN stack—MongoDB, Express.js, React, and
                      Node.js—combined with Tailwind CSS for a responsive user
                      interface. The platform integrates a wide range of
                      features including user authentication and role
                      management, course and quiz management, AI-powered
                      automatic quiz feedback and question generation, real-time
                      messaging between teachers, students, and parents, as well
                      as deadline and time-limit enforcement for assessments. A
                      key highlight is the M-Pesa integration, which allows
                      secure and convenient fee payments directly within the
                      system, solving the problem of unreliable manual payment
                      tracking. EduTech addresses common challenges in
                      traditional learning environments such as limited
                      personalization, time-consuming grading, communication
                      gaps, and inefficient payment management. By incorporating
                      artificial intelligence and digital tools, the system
                      provides a modern, scalable, and user-friendly solution
                      that enhances learning outcomes and streamlines school
                      administration.
                    </p>
                  </div>
                  <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                  </form>
                </dialog>
                <button className="btn btn-primary">
                  <a
                    href="https://ai-tutor-app-frontend.vercel.app/"
                    target="_blank"
                  >
                    Visit Website
                  </a>
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm min-w-[250px] md:min-w-[350px]">
            <figure>
              <img src={WaridiCakesImage} alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Waridi Cakes</h2>
              <p>A website for a local bakery</p>
              <div className="card-actions">
                <button
                  className="btn btn-outline btn-secondary"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  View More
                </button>
                <dialog id="my_modal_3" className="modal">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">Waridi Cakes</h3>
                    <p className="py-4">
                      This project is a modern single-page website for Waridi
                      Cakes, a cake shop specializing in wedding and event
                      cakes. The site is built with React for a component-based
                      architecture and Tailwind CSS for fast, responsive, and
                      elegant styling. The layout is structured into reusable
                      components, including a Hero section, Services showcase,
                      Image Gallery with captions and lightbox, Testimonials
                      carousel with star ratings, a Quotation request form, and
                      a Contact Us section with both contact details and a
                      message form. The Navbar supports smooth scrolling
                      navigation to different sections, ensuring a seamless
                      single-page experience across devices. Additional
                      refinements include lazy-loaded images for performance,
                      SEO-friendly meta tags, mobile responsiveness, and smooth
                      animations for an engaging user experience. The backend
                      will later be integrated using Express.js and hosted on
                      Vercel, allowing quotation and contact forms to store data
                      and send notifications efficiently.
                    </p>
                  </div>
                  <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                  </form>
                </dialog>
                <button className="btn btn-primary">
                  <a href="https://waridi-cakes.vercel.app/" target="_blank">
                    Visit Website
                  </a>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Contact*/}
      <section className="p-8 bg-neutral text-white text-center">
        <h2 className="text-3xl font-bold text-primary">Get In Touch</h2>
        <p className="mt-4 text-gray-300">
          I'd love to hear from you! Feel free to reach out via email.
        </p>

        {/* Contact Details */}
        <div className="mt-6 text-lg" id="Contact">
          <p>
            📧 Email:
            <a
              href="mailto:jjaraorie@gmail.com"
              className="text-secondary hover:underline"
              target="_blank"
            >
              jjaraorie@gmail.com
            </a>
          </p>
        </div>
      </section>

      {/*Footer*/}
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a href="mailto:jjaraorie@gmail.com" target="_blank">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-1.2 2L12 10.99 5.2 6h13.6zM4 18V8l8 5 8-5v10H4z"></path>
              </svg>
            </a>
            <a href="https://github.com/owalkz" target="_blank">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.23-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.76.85 1.23 1.93 1.23 3.25 0 4.64-2.8 5.67-5.47 5.97.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"></path>
              </svg>
            </a>
          </div>
        </nav>
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} Joel Orie - All rights
            reserved.
          </p>
        </aside>
      </footer>
    </div>
  );
}

export default App;
