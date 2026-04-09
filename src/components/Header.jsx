import React from 'react'

function Header() {
  return (
    <div>

<div>
  <div className="header-bar">
    <div className="custom-container">
      <div className="header-bar-body d-flex align-items-center justify-content-between">
        <div className="left">
          <select className="country-select" name="country" id="country">
            <option value="en">EN</option>
          </select>
        </div>
        <div className="right">
          <p>
            Level up your business with <a href="about" data-word="SYNCK." id="dataWord">ZEFCO TECHNOLOGIES</a>
          </p>
        </div>
      </div>
    </div>
  </div>
  <header className="header-area">
    <div className="custom-container">
      <div className="custom-row align-items-center justify-content-between">
        <div className="header-left d-flex align-items-center">
          <a href="index" className="logo">
            <img src="assets/icon/logo.png" width={32} height={32} alt="Logo" />
          </a>
          <div className="header-left-right">
            <a href="contact" className="theme-btn">Contact Us</a>
            <span className="menu-bar">
              <i className="fas fa-bars" />  
            </span>
          </div>
          <nav className="navbar-wrapper">
            <span className="close-menu-bar">
              <i className="fas fa-times" />   
            </span>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/pricing">Pricing</a>
              </li>
              <li className="mega-menu-item">
                <a href="/portfolio">Portfolio</a>
                <span className="dropdown-menu-item-icon">
                  <i className="fas fa-caret-down" />   
                </span>
                <div className="mega-menu mega-menu-portfolio">
                  <div className="mega-menu-inner">
                    <div className="custom-container d-flex">
                      <div className="left">
                        <div className="mega-menu-link-wrap d-flex align-items-start justify-content-between">
                          <div className="mega-menu-portfolio-card">
                            <div className="img-box">
                              <img src="assets/imgs/portfolio-mega-menu-1.jpg" alt="Portfolio" />
                            </div>
                            <div className="content-box">
                              <h3><a href="/portfolio-details">E-commerce</a></h3>
                              <p>we undertook a project to <br />migrate their existing.
                              </p>
                            </div>
                          </div>
                          <div className="mega-menu-portfolio-card">
                            <div className="img-box">
                              <img src="assets/imgs/portfolio-mega-menu-2.jpg" alt="Portfolio" />
                            </div>
                            <div className="content-box">
                              <h3><a href="/portfolio-details">App Development</a></h3>
                              <p>The mobile application has <br />significantly
                                improved.</p>
                            </div>
                          </div>
                          <div className="mega-menu-portfolio-card">
                            <div className="img-box">
                              <img src="assets/imgs/portfolio-mega-menu-3.jpg" alt="Portfolio" />
                            </div>
                            <div className="content-box">
                              <h3><a href="/portfolio-details">SAAS Integration</a></h3>
                              <p>We partnered with DEF to <br />upgrade their outdated
                                IT.</p>
                            </div>
                          </div>
                          <div className="mega-menu-portfolio-card">
                            <div className="img-box">
                              <img src="assets/imgs/portfolio-mega-menu-4.jpg" alt="Portfolio" />
                            </div>
                            <div className="content-box">
                              <h3><a href="/portfolio-details">Virtual Reality</a></h3>
                              <p>Enter into the virtual reality <br />
                                world for real experience.</p>
                            </div>
                          </div>
                        </div>
                        <div className="mega-meu-footer d-flex align-items-center justify-content-between w-full">
                          <ul className="mega-menu-social d-flex align-items-center">
                            <li><a href="#"><i className="iconoir-dribbble" /></a></li>
                            <li><a href="#"><i className="iconoir-twitter" /></a></li>
                            <li><a href="#"><i className="iconoir-instagram" /></a></li>
                            <li><a href="#"><i className="iconoir-linkedin" /></a></li>
                          </ul>
                          <p>
                            <a href="/portfolio">View Portfolio <i className="iconoir-arrow-up-right" /></a>
                          </p>
                        </div>
                      </div>
                      <div className="right">
                        <div className="mega-menu-ads">
                          <img src="assets/imgs/macbook.jpg" alt="iPad" />
                          <h2>Mobile app for a new era</h2>
                          <p>Download slack in your mobile for <br />
                            your daily usage.</p>
                          <a href="case-studie-single">View more</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="mega-menu-item">
                <a href="/services">Services</a>
                <span className="dropdown-menu-item-icon">
                  <i className="fas fa-caret-down" />   
                </span>
                <div className="mega-menu">
                  <div className="mega-menu-inner">
                    <div className="custom-container d-flex">
                      <div className="left">
                        <div className="mega-menu-link-wrap d-flex align-items-start justify-content-between">
                          <div className="mega-menu-service-cards align-items-start">
                            <div className="mega-menu-service-card">
                              <span className="icon">
                                <img src="assets/imgs/hwd-icon-1.svg" alt="Service" />
                              </span>
                              <div className="content">
                                <h2><a href="how-we-do-single">Brainstroming</a></h2>
                                <p>Ideas</p>
                              </div>
                            </div>
                            <div className="mega-menu-service-card">
                              <span className="icon">
                                <img src="assets/imgs/hwd-icon-4.svg" alt="Service" />
                              </span>
                              <div className="content">
                                <h2><a href="/how-we-do-single">Product</a></h2>
                                <p>Design</p>
                              </div>
                            </div>
                            <div className="mega-menu-service-card">
                              <span className="icon">
                                <img src="assets/imgs/hwd-icon-2.svg" alt="Service" />
                              </span>
                              <div className="/content">
                                <h2><a href="how-we-do-single">SEO</a></h2>
                                <p>Optimization</p>
                              </div>
                            </div>
                            <div className="mega-menu-service-card">
                              <span className="icon">
                                <img src="assets/imgs/hwd-icon-3.svg" alt="Service" />
                              </span>
                              <div className="content">
                                <h2><a href="how-we-do-single">Front-End</a></h2>
                                <p>Development</p>
                              </div>
                            </div>
                          </div>
                          <div className="mega-menu-links d-flex">
                            <div className="mega-menu-link">
                              <h3>Services</h3>
                              <ul>
                                <li><a href="/service_details">Development</a></li>
                                <li><a href="/service_details">Web Design</a></li>
                                <li><a href="/service_details">IT Support</a></li>
                                <li><a href="/service_details">E-Commerce</a></li>
                                <li><a href="/service_details">Cloud Things</a></li>
                                <li><a href="/service_details">CRM Solutions</a></li>
                              </ul>
                            </div>
                            <div className="mega-menu-link">
                              <h3>Our Fields</h3>
                              <ul>
                                <li><a href="#">Healthcare</a></li>
                                <li><a href="#">Banks</a></li>
                                <li><a href="#">Logistics</a></li>
                                <li><a href="#">Supermarkets</a></li>
                                <li><a href="#">Industries</a></li>
                                <li><a href="#">Hotels</a></li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="mega-meu-footer d-flex align-items-center justify-content-between w-full">
                          <ul className="mega-menu-social d-flex align-items-center">
                            <li><a href="#"><i className="iconoir-dribbble" /></a></li>
                            <li><a href="#"><i className="iconoir-twitter" /></a></li>
                            <li><a href="#"><i className="iconoir-instagram" /></a></li>
                            <li><a href="#"><i className="iconoir-linkedin" /></a></li>
                          </ul>
                          <p>Looking for new career? <a href="/career">We're hiring</a></p>
                        </div>
                      </div>
                      <div className="right">
                        <div className="mega-menu-ads">
                          <img src="assets/imgs/ipad.jpg" alt="iPad" />
                          <h2>Our product hits</h2>
                          <p>Our new best IT product of the <br />year 2023.</p>
                          <a href="case-studie-single">View more</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <a href="/company">Company</a>
              </li>
              <li>
                <a href="/Faq">FAQ</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
            </ul>
          </nav>
        </div>
       <div class="header-right">
            <div class="header-contact-info d-flex align-items-center">
                <div class="phone-number">
                    <a href="tel:+263 774 369 049">
                        Call Us 
                        <i class="iconoir-arrow-up-right"></i>
                    </a>
                  +263 774 369 049
                </div>
                 <a href="https://wa.link/6ocqur" class="theme-btn">Contact Us</a>
            </div>
        </div>
      </div>
    </div>
  </header>
</div>


    </div>
  )
}

export default Header