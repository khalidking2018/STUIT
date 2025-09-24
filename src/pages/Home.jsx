import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Typed from 'typed.js'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'

export default function Home() {
  const typedRef = useRef(null)
  useEffect(() => {
    const typed = new Typed(typedRef.current, { strings: ['NOTES', 'PYQs'], typeSpeed: 70 })
    return () => typed.destroy()
  }, [])

  useEffect(() => {
    const faqs = document.querySelectorAll('.faq')
    faqs.forEach(faq => {
      faq.addEventListener('click', () => {
        faq.classList.toggle('open')
        const icon = faq.querySelector('.faq__icon i')
        if (icon.className === 'fa-solid fa-chevron-down') icon.className = 'fa-solid fa-chevron-up'
        else icon.className = 'fa-solid fa-chevron-down'
      })
    })
    return () => {
      faqs.forEach(faq => {
        const clone = faq.cloneNode(true)
        faq.parentNode && faq.parentNode.replaceChild(clone, faq)
      })
    }
  }, [])

  return (
    <>
      <header id="top">
        <div className="cont header__cont">
          <div className="head__left">
            <h1>Fuel <span className="decor">Your</span> Success</h1>
            <h1>Access <span ref={typedRef} /></h1>
            <h1>Anytime, Anywhere</h1>
            <p>
              Now you can access NIT KKR notes and past year question papers on our educational platform. Accessible anytime, anywhere, our user-friendly website is your key to unlocking success in your studies.
            </p>
            <a href="#" className="main-but">Get Started</a>
          </div>
          <div className="head__right">
            <img src="/Header illustration.jpg" alt="img" />
          </div>
        </div>
      </header>

      <section className="branch">
        <div className="cont branch__cont">
          <div className="branch__left">
            <h1>Branches</h1>
            <p>
              NIT KKR offers several B.Tech UG courses offering in-depth knowledge and opportunities for specialization. One can choose from a range of disciplines, including Computer Science, Mechanical Engineering, Electrical Engineering, and more.
            </p>
            <a href="#">Learn More</a>
          </div>
          <div className="branch__right">
            <Link to="/branch/coe">
              <article className="category">
                <span className="category__icon"><i className="fa-solid fa-computer"></i></span>
                <h5>COE & IT</h5>
                <p>Shape the future with COE & IT: Innovation, Technology, Possibilities.</p>
              </article>
            </Link>
            <Link to="/branch/ece">
              <article className="category">
                <span className="category__icon"><i className="fa-solid fa-microchip"></i></span>
                <h5>ECE</h5>
                <p>Connect the world through ECE: Signals, Communication, Technological Advancements.</p>
              </article>
            </Link>
            <Link to="/branch/eee">
              <article className="category">
                <span className="category__icon"><i className="fa-solid fa-bolt"></i></span>
                <h5>Electrical</h5>
                <p>Power the world with EEE: Electricity, Systems, Sustainable Solutions.</p>
              </article>
            </Link>
            <Link to="/branch/civil">
              <article className="category">
                <span className="category__icon"><i className="fa-solid fa-helmet-safety"></i></span>
                <h5>Civil</h5>
                <p>Build the world around us: Infrastructure, Structures, Sustainable Development.</p>
              </article>
            </Link>
            <Link to="/branch/mech">
              <article className="category">
                <span className="category__icon"><i className="fa-sharp fa-solid fa-gears"></i></span>
                <h5>Mechanical</h5>
                <p>Engineer the future: Machines, Innovation, Mechanical Systems, Manufacturing.</p>
              </article>
            </Link>
            <Link to="/branch/prod">
              <article className="category">
                <span className="category__icon"><i className="fa-solid fa-diagram-project"></i></span>
                <h5>Production</h5>
                <p>Transform ideas into reality: Optimization, Efficiency, Manufacturing.</p>
              </article>
            </Link>
          </div>
        </div>
      </section>

      <section className="faqs">
        <h1>Frequently Asked Questions</h1>
        <div className="cont faqs__cont">
          {[
            ['Are these PYQs sufficient for scoring above 9 CGPA ?', 'Absolutely! These PYQs are continuesly repeating in coming semester examinations. These questions are important from the POV of learning as well as gaining good scores in exam.'],
            ['Do these notes cover all the essential topics for exam ?', 'Yes! Most of these notes are handwritten, prepared by your own seniors. Thus they are highly authentic and enough from examination point of view.'],
            ['There are many topics whose notes are missing. when will we get those as well ?', 'The notes are updated and added on the site as soon as a new topic is added in syllabus. The topics you are concerned about maybe the newer ones.'],
            ['Will you provide the solutions of these PYQs in future ?', "Our team is always trying to add value to a student's knowledge. We have plans for providing detailed video solutions of each PYQ from highly experienced faculty in future."],
            ['How do PYQs help us in exams ? What is the plus point of them ?', 'The PYQs are very essential for having an advance practice of the type of questions that can appear in your upcoming exam. further, these PYQs had been repeating in exams year after year consistently.'],
            ["Isn't it beneficial for us to make our own handwritten notes ?", 'Yes! You should make your own short notes which cover all essential topics in crisp and precise way. But the notes we are providing contains the detailed explanation of the topics in your course. These notes acts as an reference material for students during exams.']
          ].map(([q,a], idx) => (
            <article key={idx} className="faq">
              <div className="faq__icon"><i className="fa-solid fa-chevron-down"></i></div>
              <div className="ques__ans">
                <h4>{q}</h4>
                <p>{a}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cont testimonials__cont">
        <h1>Students' Testimonials</h1>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          centeredSlides
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
        >
          {[
            { img: '/3135823.jpg', name: 'Tanya', text: 'The notes on this website are incredibly detailed and well-organized. They have been a lifesaver for my B.Tech studies, helping me understand complex concepts easily.' },
            { img: '/3135768.jpg', name: 'Moksh', text: 'I am extremely impressed with the overall experience on this website. The notes are well-structured, the PYQ collection is extensive, and the user interface is excellent. Highly recommended!' },
            { img: '/zishan.jpg', name: 'Zishan', text: 'The PYQ section has been a game-changer for me. Practicing previous year questions has significantly improved my exam performance and boosted my confidence.' },
            { img: '/khalid.jpg', name: 'Khalid', text: 'The quality of the notes is top-notch. They cover all the important topics and are written in a concise yet comprehensive manner, making studying a breeze.' },
            { img: '/3135715.jpg', name: 'Karan', text: 'I love how user-friendly the website is. The interface is intuitive, making it easy to navigate through different subjects and find the specific notes or PYQ I need.' },
            { img: '/khalid.jpg', name: 'Priya', text: 'The PYQ section is fantastic! It provides a wide range of previous year question papers with detailed solutions, which have been instrumental in my exam preparation.' }
          ].map((t, i) => (
            <SwiperSlide key={i} className="testimonial">
              <div className="avatar"><img src={t.img} alt="" /></div>
              <div className="testi__info"><h5>{t.name}</h5><small>Student</small></div>
              <div className="testi__body"><p>{t.text}</p></div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination"></div>
      </section>
    </>
  )
}


