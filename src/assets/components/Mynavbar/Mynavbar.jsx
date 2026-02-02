import React, { useState, useEffect } from 'react'
import { Menu } from 'lucide-react'
import { Col, Container, Row } from 'react-bootstrap'

function Mynavbar() {
  

  const [active, setActive] = useState(false)

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={`navmain ${scrolled ? "nav-white" : "nav-transparent"}`}>

      <Container>
        <Row>
          <Col>
            <div>
              <img id='navimg' src="https://images.squarespace-cdn.com/content/v1/5eb27eb293421017739171f4/69333822-9265-4323-bde8-50dcba21ae61/PNG.png?format=1500w" alt="" />
            </div>
          </Col>
          <Col className='col2'>
            <div className='optionsnav' >
              <ul>
                <li>
                  <a className='' href="">Our Team</a>
                </li>
                <li>
                  <a className='' href="">Services</a>
                </li>
                <li>
                  <a className='' href="">Blog</a>
                </li>
                <li>
                  <a id='btnnav' className='btn' href="">Book an Appointment</a>
                </li>
              </ul>
              <div
                className='hburger'
                onClick={() => setActive(!active)}
              >
                <Menu id='menuicon'  color={scrolled ? "#000000" : "#ffffff"} strokeWidth={2.75} />
              </div>
            </div>

            <span className={`optionsnavhidden ${active ? "active" : ""}`}>

              <ul>
                <li>
                  <a href="">Our Team</a>
                </li>
                <li>
                  <a href="">Services</a>
                </li>
                <li>
                  <a href="">Blog</a>
                </li>
                <li>
                  <a id='' className='btnhidden' href="">Book an Appointment</a>
                </li>
              </ul>
            </span >
          </Col>
        </Row>


      </Container>
    </div>
  )
}

export default Mynavbar
