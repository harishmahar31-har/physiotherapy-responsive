import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import MyComponents from './MyComponents';

const Section6 = () => {
  return (
    <div className='Section6'>
      <Container>
        <Row>
            <Col className='left' md={6}>
                <h1>Book an Appointment</h1>
                <h6>Call us on (08) 6296 2323 or click the link below to book online.</h6>
                <a className='btn' href="">Book an Appointment</a>
            </Col>
            <Col className='right' md={6}>
                <MyComponents />
            </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Section6;
