import React from 'react'

function About() {
  return (
    <div>

<div>
  {/* About Hero */}
  <section className="hero-service-wrap hero-section-wrap hero-about-wrap">
    <div className="hero-section-content-wrap">
      <div className="custom-container">
        <div className="hero-portfolio-body">
          <div className="hero-section-content text-center">
            <h5 className="section-subtitle">Zefco Technologies</h5>
            <h1 className="section-title fade-in">Our company provide a best 
              horizon tech solutions</h1>
            <p>Experience the transformative power of innovation and seamless solutions with
              dynamics. Our journey doesn't end with the delivery of a solution.</p>
          </div>
          <div className="hero-company-boxes">
            <div className="hero-company-box simple-shadow">
              <h1>300+</h1>
              <h3>Projects</h3>
              <p>We are spread around
                the world.</p>
            </div>
            <div className="hero-company-box simple-shadow">
              <h1>100%</h1>
              <h3>Client Satisfaction</h3>
              <p>Our clients a happy with 
                our service.</p>
            </div>
            <div className="hero-company-box simple-shadow">
              <h1>15k</h1>
              <h3>Legal Customers</h3>
              <p>Our customers are from
                many countries.</p>
            </div>
            <div className="hero-company-box simple-shadow">
              <h1>1995</h1>
              <h3>We Established On</h3>
              <p>Our company have a 
                great history.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Client Section */}
  <section className="client-area">
    <div className="clients clients-marquee d-flex align-items-center">
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo1.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo2.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo3.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo4.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo5.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo2.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo3.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo4.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo5.svg" alt="Client" />
      </div>
      <div className="client-logo simple-shadow">
        <img src="assets/imgs/client-logo2.svg" alt="Client" />
      </div>
      <div className="client-logo" style={{minWidth: 0}} />
    </div>
  </section>
  {/* Service */}
  <section className="company-service-area">
    <div className="custom-container">
      <div className="hero-service-about">
        <div className="section-header d-flex align-items-center justify-content-between w-full">
          <div className="left">
            <h5 className="section-subtitle">OUR COMPANY</h5>
            <h1 className="section-title">Why our company is too popular?</h1>
            <p>Contact us today to begin your journey!</p>
          </div>
          <a href="contact" className="theme-btn">Contact Us</a>
        </div>
        <img src="assets/imgs/hero-company-about.jpg" alt="Service About" />
        <div className="hero-service-about-body">
          <p>Our team is a collective force of top talents, pros, experts, and visionaries from diverse fields. With a passion for excellence, our professionals bring a wealth of experience and knowledge to every project. At Slack, we are committed to delivering nothing short of excellence. From concept to implementation, we maintain the highest standards of quality and craftsmanship, leaving no room for compromise.</p>
          <ul>
            <li>
              <i className="las la-check" /> Managed Services and Products
            </li>
            <li>
              <i className="las la-check" /> Flexibility and Adaptability
            </li>
            <li>
              <i className="las la-check" /> Competitive Advantage
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  {/* Service Area */}
  <section className="service4-area service-area">
    <div className="custom-container">
      <div className="service-section-header section-header d-flex align-items-end justify-content-between">
        <div className="left">
          <h5 className="section-subtitle">WHAT WE’RE OFFERING</h5>
          <h1 className="section-title">Dealing in all professional <br />IT services.</h1>
        </div>
        <p>One fundamental aspect of IT services is infrastructure management. This involves the design,
          implementation, and maintenance of the hardware, software, networks, and servers.</p>
      </div>
      <div className="services-list d-flex">
        <div className="service-card simple-shadow pop-in">
          <img src="assets/imgs/service-icon-1.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="#">Development</a></h3>
          <p>Our development is pixel perfect in all ways.</p>
        </div>
        <div className="service-card simple-shadow pop-in">
          <img src="assets/imgs/service-icon-2.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="#">Woo Commerce</a></h3>
          <p>We have a best team for your shopping websites.</p>
        </div>
        <div className="service-card simple-shadow pop-in">
          <img src="assets/imgs/service-icon-3.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="#">CRM Solutions</a></h3>
          <p>We enhance customer experiences for success.</p>
        </div>
        <div className="service-card simple-shadow pop-in">
          <img src="assets/imgs/service-icon-4.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="#">Web Design</a></h3>
          <p>We create vibrant, intuitive and minimalist web</p>
        </div>
        <div className="service-card simple-shadow pop-in">
          <span className="service-badge">Free!</span>
          <img src="assets/imgs/service-icon-5.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="#">IT Support</a></h3>
          <p>We offers expert assistance for your IT issues.</p>
        </div>
      </div>
    </div>
  </section>
  {/* Our Team */}
  <section className="our-team-2-area">
    <div className="custom-container">
      <div className="section-header our-team-2-header d-flex align-items-center justify-content-between w-full">
        <img className="animation-slide-right bg-shape" src="assets/imgs/bg-shape-10.svg" alt="Shape" />
        <div className="left">
          <h5 className="section-subtitle">OUR TEAM</h5>
          <h1 className="section-title">Our professional experts</h1>
          <p>Our team is a collective force of top talents, experts, and <br />
            visionaries from diverse fields.</p>
        </div>
        <a href="contact" className="theme-btn">Book an appointment with our expert now</a>
      </div>
    </div>
  </section>
  {/* About */}
  <section className="about-service3-area">
    <div className="custom-container">
      <div className="custom-row align-items-center">
        <div className="img-box">
          <img src="assets/imgs/about-service-3.png" alt="About" />
        </div>
        <div className="content-box">
          <h1>Why our services are <br />
            better than others?</h1>
          <p>We don't believe in a one-size-fit-all approach. Our services are carefully customized to suit your specific need, ensuring you to achieve your goals.</p>
          <p>We believe in delivering value that extends  your beyond the immediate project. Our services are designed to provide a long-term benefits.</p>
          <ul>
            <li>
              <i className="las la-check" /> PPD Development
            </li>
            <li>
              <i className="las la-check" /> Quick Response
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  {/* CTA */}
  <section className="cta-area">
    <div className="custom-container">
      <div className="cta-body text-center">
        <img src="assets/imgs/bg-shape-11.svg" alt="Shape" className="animation-slide-left bg-shape" />
        <div className="our-expert-team-box">
          <div className="our-expert-team-box-inner d-flex align-items-center">
            <div className="imgs d-flex align-items-center">
              <img src="assets/imgs/small-img-4.png" alt="team" />
              <img src="assets/imgs/small-img-3.png" alt="team" />
              <img src="assets/imgs/small-img-2.png" alt="team" />
              <img src="assets/imgs/small-img-1.png" alt="team" />
            </div>
          </div>
        </div>
        <h2>Need any further assitance?</h2>
        <p>Feel free to reach out for any inquiries or assistance.</p>
        <a href="contact" className="theme-btn">Book an appointment now</a>
      </div>
    </div>
  </section>
</div>



    </div>
  )
}

export default About