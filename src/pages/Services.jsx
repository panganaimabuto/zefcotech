import React from 'react'

function Services() {
  return (
    <div>
<div>
  {/* Service Hero */}
  <section className="hero-service-wrap hero-section-wrap">
    <div className="hero-section-content-wrap">
      <div className="custom-container">
        <div className="hero-section-content text-center">
          <h5 className="section-subtitle">Our Services</h5>
          <h1 className="section-title fade-in">Empowering you with premier <br />
            solutions and support</h1>
          <p>At Premier Services, we are committed to providing exceptional solutions and <br />unwavering support to meet your every need.</p>
        </div>
        <div className="hero-service-about">
          <img src="assets/imgs/hero-service-about.jpg" alt="Service About" />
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
    </div>
  </section>
  {/* Service Area */}
  <section className="service-area">
    <div className="custom-container">
      <div className="service-section-header section-header d-flex align-items-end justify-content-between">
        <div className="left">
          <h5 className="section-subtitle">WHAT WE’RE OFFERING</h5>
          <h1 className="section-title">Dealing in all professional <br />IT services.</h1>
        </div>
        <p>One fundamental aspect of IT services is infrastructure management. This involves the design,
          implementation, and maintenance of the hardware, software, networks, and servers.</p>
      </div>
      <div className="services-list">
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-1.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Development</a></h3>
          <p>Our development is pixel perfect in all ways.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-2.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Woo Commerce</a></h3>
          <p>We have a best team for your shopping websites.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-3.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">CRM Solutions</a></h3>
          <p>We enhance customer experiences for success.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-4.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Web Design</a></h3>
          <p>We create vibrant, intuitive and minimalist web</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-6.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Hardware Services</a></h3>
          <p>We offers expert assistance
            for your IT issues.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/hwd-icon-4.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Cloud Services</a></h3>
          <p>we can provide all around
            the world.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-7.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Network Security</a></h3>
          <p>We have a best team for your shopping websites.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-8.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Monitoring</a></h3>
          <p>We enhance customer
            experiences for success.</p>
        </div>
        <div className="service-card simple-shadow">
          <img src="assets/imgs/service-icon-9.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">Email Services</a></h3>
          <p>We create vibrant, intuitive
            and minimalist web</p>
        </div>
        <div className="service-card simple-shadow">
          <span className="service-badge">Free!</span>
          <img src="assets/imgs/service-icon-5.svg" alt="Service Icon" className="service-icon" />
          <h3><a href="service-details">IT Support</a></h3>
          <p>We offers expert assistance for your IT issues.</p>
        </div>
      </div>
    </div>
  </section>
  {/* Case Studio */}
  <section className="case-studio-area">
    <div className="custom-container">
      <div className="case-studio-header text-center">
        <h5 className="section-subtitle">CASE STUDIES</h5>
        <h1 className="section-title">Detailing of our products</h1>
      </div>
      <div className="case-studio">
        <ul className="nav nav-pills case-studio-tabs" id="myTab" role="tablist">
          <li className="nav-item">
            <button className="nav-link active" id="development-tab" data-bs-toggle="tab" href="#development" role="tab" aria-controls="development" aria-selected="true">Development</button>
          </li>
          <li className="nav-item">
            <button className="nav-link" id="woo_commerce-tab" data-bs-toggle="tab" href="#woo_commerce" role="tab" aria-controls="woo_commerce" aria-selected="false">Woo Commerce</button>
          </li>
          <li className="nav-item">
            <button className="nav-link" id="crm_solutions-tab" data-bs-toggle="tab" href="#crm_solutions" role="tab" aria-controls="crm_solutions" aria-selected="false">CRM Solutions</button>
          </li>
          <li className="nav-item">
            <button className="nav-link" id="web_designing-tab" data-bs-toggle="tab" href="#web_designing" role="tab" aria-controls="web_designing" aria-selected="false">Web Designing</button>
          </li>
          <li className="nav-item">
            <button className="nav-link" id="it_support-tab" data-bs-toggle="tab" href="#it_support" role="tab" aria-controls="it_support" aria-selected="false">IT Support</button>
          </li>
        </ul>
        <div className="tab-content case-studio-tab-content">
          <div className="tab-pane fade show active" id="development" role="tabpanel" aria-labelledby="development-tab">
            <div className="case-studio-body d-flex">
              <div className="left d-flex flex-1">
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Web Development</a>
                  <img src="assets/imgs/case-studio-1.jpg" alt="Case Studio" />
                </div>
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Mobile Development</a>
                  <img src="assets/imgs/case-studio-2.jpg" alt="Case Studio" />
                </div>
              </div>
              <div className="right">
                <div className="case-studio-contents service-card card-h">
                  <img src="assets/imgs/service-icon-1.svg" alt="ICON" />
                  <h3>Development</h3>
                  <p>Software development is a dynamic and rapidly evolving field that plays a
                    pivotal role in shaping the digital landscape we live in today. It
                    encompasses the processes, methodologies, and practices used to design,
                    create, deploy, and maintain software applications and systems.</p>
                  <a href="#" className="theme-btn">
                    <i className="iconoir-arrow-up-right" /> 
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="tab-pane fade" id="woo_commerce" role="tabpanel" aria-labelledby="woo_commerce-tab">
            <div className="case-studio-body d-flex">
              <div className="left d-flex flex-1">
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">electro.</a>
                  <img src="assets/imgs/case-studio-3.jpg" alt="Case Studio" />
                </div>
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Visit Site Now</a>
                  <img src="assets/imgs/case-studio-4.jpg" alt="Case Studio" />
                </div>
              </div>
              <div className="right">
                <div className="case-studio-contents service-card card-h">
                  <img src="assets/imgs/service-icon-2.svg" alt="ICON" />
                  <h3>Woo Commerce</h3>
                  <p>Software development is a dynamic and rapidly evolving field that plays a
                    pivotal role in shaping the digital landscape we live in today. It
                    encompasses the processes, methodologies, and practices used to design,
                    create, deploy, and maintain software applications and systems.</p>
                  <a href="#" className="theme-btn">
                    <i className="iconoir-arrow-up-right" /> 
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="tab-pane fade" id="crm_solutions" role="tabpanel" aria-labelledby="crm_solutions-tab">
            <div className="case-studio-body d-flex">
              <div className="left d-flex flex-1">
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">CRM Solutions</a>
                  <img src="assets/imgs/case-studio-5.jpg" alt="Case Studio" />
                </div>
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Mobile Development</a>
                  <img src="assets/imgs/case-studio-6.jpg" alt="Case Studio" />
                </div>
              </div>
              <div className="right">
                <div className="case-studio-contents service-card card-h">
                  <img src="assets/imgs/service-icon-3.svg" alt="ICON" />
                  <h3>CRM Solutions</h3>
                  <p>Software development is a dynamic and rapidly evolving field that plays a
                    pivotal role in shaping the digital landscape we live in today. It
                    encompasses the processes, methodologies, and practices used to design,
                    create, deploy, and maintain software applications and systems.</p>
                  <a href="#" className="theme-btn">
                    <i className="iconoir-arrow-up-right" /> 
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="tab-pane fade" id="web_designing" role="tabpanel" aria-labelledby="web_designing-tab">
            <div className="case-studio-body d-flex">
              <div className="left d-flex flex-1">
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Web Designing</a>
                  <img src="assets/imgs/case-studio-7.jpg" alt="Case Studio" />
                </div>
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Mobile Development</a>
                  <img src="assets/imgs/case-studio-8.jpg" alt="Case Studio" />
                </div>
              </div>
              <div className="right">
                <div className="case-studio-contents service-card card-h">
                  <img src="assets/imgs/service-icon-4.svg" alt="ICON" />
                  <h3>Web Designing</h3>
                  <p>Software development is a dynamic and rapidly evolving field that plays a
                    pivotal role in shaping the digital landscape we live in today. It
                    encompasses the processes, methodologies, and practices used to design,
                    create, deploy, and maintain software applications and systems.</p>
                  <a href="#" className="theme-btn">
                    <i className="iconoir-arrow-up-right" /> 
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="tab-pane fade" id="it_support" role="tabpanel" aria-labelledby="it_support-tab">
            <div className="case-studio-body d-flex">
              <div className="left d-flex flex-1">
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">IT Support</a>
                  <img src="assets/imgs/case-studio-9.jpg" alt="Case Studio" />
                </div>
                <div className="case-studio-img-card simple-shadow">
                  <a href="#" className="case-studio-cat">Mobile Development</a>
                  <img src="assets/imgs/case-studio-10.jpg" alt="Case Studio" />
                </div>
              </div>
              <div className="right">
                <div className="case-studio-contents service-card card-h">
                  <img src="assets/imgs/service-icon-5.svg" alt="ICON" />
                  <h3>IT Support</h3>
                  <p>Software development is a dynamic and rapidly evolving field that plays a
                    pivotal role in shaping the digital landscape we live in today. It
                    encompasses the processes, methodologies, and practices used to design,
                    create, deploy, and maintain software applications and systems.</p>
                  <a href="#" className="theme-btn">
                    <i className="iconoir-arrow-up-right" /> 
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* About Section */}
  <section className="about-area">
    <div className="custom-container">
      <div className="custom-row justify-content-between align-items-center">
        <div className="left-content">
          <h5 className="section-subtitle">CONSULTING EXCELLENCE</h5>
          <h1 className="section-title">Best pathway to our clients.</h1>
          <p>Our consulting process begins with a 
            thorough assessment of your current IT 
            infrastructure, workflows, and pain points.</p>
          <ul>
            <li>
              <i className="icon-check las la-check" /> 24/7 Full Service Support
            </li>
            <li>
              <i className="icon-check las la-check" /> Immediate Response
            </li>
            <li>
              <i className="icon-check las la-check" /> Easy to Approach us
            </li>
          </ul>
        </div>
        <div className="right-content">
          <div className="about-timeline">
            <div className="about-timeline-item">
              <div className="about-timeline-item-inner">
                <img src="assets/imgs/bg-shape-2.svg" alt="Shape" className="line-shape" />
                <span className="number">01</span>
                <h3>Discovery and Analysis</h3>
                <p>Perform a analysis of the client's existing IT systems.</p>
              </div>
            </div>
            <div className="about-timeline-item">
              <div className="about-timeline-item-inner">
                <img src="assets/imgs/bg-shape-2.svg" alt="Shape" className="line-shape" />
                <span className="number">02</span>
                <h3>Tailored Solutions</h3>
                <p>Develop IT solutions based on the analysis phase.</p>
              </div>
            </div>
            <div className="about-timeline-item">
              <div className="about-timeline-item-inner">
                <img src="assets/imgs/bg-shape-2.svg" alt="Shape" className="line-shape" />
                <span className="number">03</span>
                <h3>Deployment and Support</h3>
                <p>Regularly communicate with our client to any concern.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* About */}
  <section className="about-service3-area">
    <div className="custom-container">
      <div className="custom-row align-items-center">
        <div className="img-box">
          <img src="assets/imgs/about-service-2.png" alt="About" />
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
  {/* Contact */}
  <section className="contact-area">
    <div className="custom-container">
      <div className="custom-row">
        <div className="contact-form-wrap">
          <div className="contact-form-body">
            <h5 className="section-subtitle">Contact</h5>
            <h1 className="section-title">Lets get in touch</h1>
            <p>You can reach us anytime via <a href="/cdn-cgi/l/email-protection#0b69677e6e696a786e4b666a626725686466"><span className="__cf_email__" data-cfemail="e0828c958582819385a08d81898cce838f8d">[email&nbsp;protected]</span></a></p>
            <form action="https://wpriverthemes.com/HTML/synck/assets/mail/contact.php" method="POST" className="contact-form">
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="first_name">First Name</label>
                  <input id="first_name" type="text" name="first_name" placeholder="First Name" />
                </div>
                <div className="input-group">
                  <label htmlFor="last_name">Last Name</label>
                  <input id="last_name" type="text" name="last_name" placeholder="Last Name" />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="Your Email" />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group phone-number">
                  <select className="number-prefix">
                    <option value="uk">UK</option>
                    <option value="us">US</option>
                  </select>
                  <label htmlFor="phone_number">Phone Number</label>
                  <input id="phone_number" type="text" name="phone_number" placeholder="Your Number" />
                </div>
                <div className="input-group">
                  <label htmlFor="country">Country</label>
                  <input type="text" id="homeland" name="country" placeholder="Your Country" />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="message">Message</label>
                  <textarea name="message" id="message" placeholder="Leave us a message...." defaultValue={""} />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group input-checkbox">
                  <input type="checkbox" id="privacy_policy_accept" />
                  <label htmlFor="privacy_policy_accept">You agree to our <a href="#">terms and conditions.</a></label>
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <button id="submit" className="theme-btn">Get Started</button>
                </div>
              </div>
              {/* Alert Message */}
              <div className="input-row">
                <div className="input-group alert-notification">
                  <div id="alert-message" className="alert-msg" />
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="contact-experience">
          <ul>
            <li>
              <h1>8+ <span>Years</span></h1>
              <p>Field Experience </p>
            </li>
            <li>
              <h1>250+ <span>Projects</span></h1>
              <p>Done Around World </p>
            </li>
            <li>
              <h1>99%</h1>
              <p>Client Satisfaction</p>
            </li>
            <li>
              <h1>2019 <span>Year</span></h1>
              <p>Established On</p>
            </li>
            <li>
              <h1>2 <span>Mins</span></h1>
              <p>Response Time</p>
            </li>
          </ul>
        </div>
        <div className="contact-infos">
          <div className="contact-infos-inner">
            <div className="contact-info">
              <img src="assets/imgs/support-icon.svg" alt="Support" />
              <h3>Contact Info</h3>
              <p>
                +263 774 369 049<br />
                <a href="/cdn-cgi/l/email-protection" className="__cf_email__" data-cfemail="03416f766661627066436e626a6f2d606c6e">[email&nbsp;protected]</a>
              </p>
            </div>
            <div className="contact-office-info contact-info">
              <img src="assets/imgs/map-icon.svg" alt="Map" />
              <h3>Visit our office</h3>
              <p>19055 Blackway Belvedere Harare</p>
            </div>
            <ul className="contact-social-links">
              <li>
                <a href="#">
                  <i className="iconoir-dribbble" /> Dribbble
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="iconoir-twitter" /> Twitter
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="iconoir-instagram" /> Instagram
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="iconoir-linkedin" /> linkedin
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>


    </div>
  )
}

export default Services