export default function Contact() {
  return (
    <div className="cont main">
      <div className="container" style={{ marginTop: '5.5rem' }}>
        <div className="content">
          <div className="left-side">
            <div className="address details">
              <i className="ri-home-7-line"></i>
              <div className="topic">Address</div>
              <div className="text-one">NIT Kurukshetra</div>
              <div className="text-two">Thanesar,Haryana(136119)</div>
            </div>
            <div className="phone details">
              <i className="ri-smartphone-line"></i>
              <div className="topic">Phone</div>
              <div className="text-one">+91 62022 14007</div>
              <div className="text-two">+91 93063 17722</div>
            </div>
            <div className="email details">
              <i className="ri-mail-line"></i>
              <div className="topic">Email</div>
              <div className="text-one">12212032@nitkkr.ac.in</div>
              <div className="text-two">12212028@nitkkr.ac.in</div>
            </div>
          </div>
          <div className="right-side">
            <div className="topic-text">Contact us</div>
            <p style={{ fontSize: '.80rem', textAlign: 'center' }}>Feel free to reach out to us via email or phone for general inquiries, partnership opportunities, or any other matter related to our educational content. Our knowledgeable team is ready to assist you and provide the information you need.</p>
            <form onSubmit={(e)=> e.preventDefault()}>
              <div className="input-box">
                <input type="text" placeholder="Enter your name" />
              </div>
              <div className="input-box">
                <input type="email" placeholder="Enter your email" />
              </div>
              <div className="input-box message-box">
                <textarea cols="30" rows="10" placeholder="Enter your message" />
              </div>
              <div className="button"><input type="button" value="Submit" /></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}


