import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import logo from '../../jpgs/Section7/Cplogo.webp'

const Section7 = () => {
    return (
        <div className='Section7'>
            <Container>
                <Row>
                    <Col md={3} sm={6} className='col1'>
                        <img src={logo} alt="" />
                    </Col>
                    <Col md={2} sm={6} className= 'col2'>
                        <h4>Quick Links</h4>
                        <div className='atags'>
                            <a href="">Home</a>
                            <a href="">Our services</a>
                            <a href="">Blogs</a>
                        </div>

                    </Col>
                    <Col md={4} sm={6} className='col3'>
                        <h4>Contact Info</h4>
                        <div className='info'>
                            <h5>Phone: <a href="">(08) 6296 2323</a></h5>
                            <h5>Email: <a href="">mail@cornerstonephysiotherapy.com.au</a></h5>
                            <h5>Address: <h6>Suite 1, Level 1 Aveley Medical
                                Centre, 15 Flecker Promenade
                                AVELEY WA 6069</h6></h5>
                        </div>
                    </Col>
                    <Col md={3} sm={6} className='col4'>
                        <h4>Opening Hours</h4>
                        <div className='timing'>
                            <h6>Monday — 8am - 7pm</h6>
                            <h6>Tuesday — 8am - 7pm</h6>
                            <h6>Wednesday — 8am - 5pm</h6>
                            <h6>Thursday — 8am - 7pm</h6>
                            <h6>Friday — 8am - 7pm</h6>
                            <h6>Saturday — 8am - 1pm</h6>
                            <h6>Sunday  —  Closed</h6>
                        </div>
                    </Col>
                </Row>
                <div className='copyright'>

                    <h6>Copyright© 2024 Cornerstone Physiotherapy AVELEY. All Right Reserved</h6>
                </div>
            </Container>
        </div>
    );
}

export default Section7;
