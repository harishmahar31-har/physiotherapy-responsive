import React from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import Dry from "../../../assets/jpgs/Section3/Dry Needling.webp"
import Epc from "../../../assets/jpgs/Section3/EPC-CDM Care Plan.webp"
import Gen from "../../../assets/jpgs/Section3/General Physiotherapy.webp"
import Motor from "../../../assets/jpgs/Section3/Motor Vehicle Accidents.webp"
import Post from "../../../assets/jpgs/Section3/Post-Surgery Rehabilitation.webp"
import Work from "../../../assets/jpgs/Section3/Worker's Compensation.webp"

const Section3 = () => {
  return (
    <div className='Section3'>
      <Container>
        <h1>Our Services</h1>
        <Row>
            <Col lg={4} sm={6}>
            <img  src={Gen} alt="" />
            <h4>General Physiotherapy</h4>
            </Col>
            <Col lg={4} sm={6}>
            <img src={Motor} alt="" />
            <h4>Motor Vehicle Accidents</h4>
            </Col>
            <Col lg={4} sm={6}>
            <img src={Post} alt="" />
            <h4>Post-Surgery Rehabilitation</h4>
            </Col>
            <Col lg={4} sm={6}>
            <img src={Dry} alt="" />
            <h4>Dry Needling</h4>
            </Col>
            <Col lg={4} sm={6}>
            <img style={{height:"78%"}} src={Work} alt="" />
            <h4>Workers' Compensation</h4>
            </Col>
            <Col lg={4} sm={6}>
            <img style={{height:"78%"}} src={Epc} alt="" />
            <h4>EPC/CDM Care Plan</h4>
            </Col>
        </Row>
        <div className='btn'>
          <Button type='button' className='rounded-pill' >Read More</Button>
        </div>
      </Container>
    </div>
  );
}

export default Section3;
