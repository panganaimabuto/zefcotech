import React from 'react'

function Faq() {
  return (
    <div>



<div>
  {/* Faq Hero */}
  <section className="hero-service-wrap hero-section-wrap hero-portfolio-wrap hero-faq-wrap">
    <div className="hero-section-content-wrap">
      <div className="custom-container">
        <div className="hero-portfolio-body">
          <div className="hero-section-content text-center">
            <h5 className="section-subtitle">FAQ</h5>
            <h1 className="section-title fade-in">Our expert team give answers to <br />
              your common questions</h1>
            <p>Welcome to our FAQs section, where we address the most common questions and <br />
              queries our clients and visitors often have.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Faq */}
  <section className="faq-area  faq-style-2-area">
    <div className="custom-container">
      <div className="faq-inner">
        <h5 className="section-subtitle">FAQ SECTION</h5>
        <h1 className="section-title">Frequently asked questions</h1>
        <div className="faq-items-box">
          <div className="faq-col">
            <div id="accordion">
              <div className="faq-box">
                <h5 className="card-header" id="headingOne">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> What does your company will provide?
                  </button>
                </h5>
                <div id="collapseOne" className="collapse show" aria-labelledby="headingOne" data-parent="#accordion">
                  <div className="card-body">
                    At our IT service company, we give offer a comprehensive range of server solutions,
                    including managed IT in services, network infrastructure setup.
                  </div>
                </div>
              </div>
              <div className="faq-box">
                <h5 className="card-header" id="headingTwo">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> Do you offer training for employees?
                  </button>
                </h5>
                <div id="collapseTwo" className="collapse" aria-labelledby="headingTwo" data-parent="#accordion">
                  <div className="card-body">
                    Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity 
                  </div>
                </div>
              </div>
              <div className="faq-box">
                <h5 className="card-header" id="headingThree">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> Do you offer 24/7 support for services?
                  </button>
                </h5>
                <div id="collapseThree" className="collapse" aria-labelledby="headingThree" data-parent="#accordion">
                  <div className="card-body">
                    Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity 
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="faq-col">
            <div id="accordion2">
              <div className="faq-box">
                <h5 className="card-header" id="headingFour">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="true" aria-controls="collapseFour">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> Can you assist with recovery planning?
                  </button>
                </h5>
                <div id="collapseFour" className="collapse show" aria-labelledby="headingFour" data-parent="#accordion2">
                  <div className="card-body">
                    Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity 
                  </div>
                </div>
              </div>
              <div className="faq-box">
                <h5 className="card-header" id="headingFive">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> Can you help with cloud management?
                  </button>
                </h5>
                <div id="collapseFive" className="collapse" aria-labelledby="headingFive" data-parent="#accordion2">
                  <div className="card-body">
                    Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity 
                  </div>
                </div>
              </div>
              <div className="faq-box">
                <h5 className="card-header" id="headingSix">
                  <button data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                    <div className="icon">
                      <img src="assets/imgs/question-icon.svg" alt="Icon" />
                    </div> How can get started with your services?
                  </button>
                </h5>
                <div id="collapseSix" className="collapse" aria-labelledby="headingSix" data-parent="#accordion2">
                  <div className="card-body">
                    Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div class="faq-items-box">
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>What does your company will provide?</h3>
                          <p>At our IT service company, we give offer a comprehensive range of server solutions, including managed IT in services, network infrastructure setup.</p>
                      </div>
                  </div>
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>What does your company will provide?</h3>
                          <p>At our IT service company, we give offer a comprehensive range of server solutions, including managed IT in services, network infrastructure setup.</p>
                      </div>
                  </div>
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>Do you offer 24/7 support for services?</h3>
                      </div>
                  </div>
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>Can you assist with recovery planning?</h3>
                      </div>
                  </div>
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>Can you help with cloud management?</h3>
                      </div>
                  </div>
                  <div class="faq-box">
                      <div class="icon">
                          <img src="./assets/imgs/question-icon.svg" alt="Icon"/>
                      </div>
                      <div class="content-body">
                          <h3>How can get started with your services?</h3>
                      </div>
                  </div>
              </div> */}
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
  {/* CTA */}
  <section className="cta-area cta-area2">
    <div className="custom-container">
      <div className="cta-body text-center d-flex align-items-center justify-content-between">
        <img src="assets/imgs/bg-shape-12.png" alt="Shape" className="animation-slide-right bg-shape" />
        <div className="left">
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
          <h2>Build your project with us, Make it world class</h2>
          <p>Our projects are born from a passion for innovation that knows no bounds.</p>
        </div>
        <a href="contact" className="theme-btn">Book an appointment now</a>
      </div>
    </div>
  </section>
</div>





    </div>
  )
}

export default Faq