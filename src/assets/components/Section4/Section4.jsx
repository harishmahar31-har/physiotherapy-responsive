import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import img1 from '../../../assets/jpgs/Section4/Dot.webp'
import img2 from '../../../assets/jpgs/Section4/Blue background.webp'
import img3 from '../../../assets/jpgs/Section4/Therapy on leg.webp'
import img4 from '../../../assets/jpgs/Section4/Therapy on back.webp'
import img5 from '../../../assets/jpgs/Section4/Circles.webp'
import { SquareCheckBig } from 'lucide-react'

const Section4 = () => {
    return (
        <div className='Section4'>
            <Container>
                <Row>
                    <Col className='left' md={6}>
                        <div className='emptydiv'>
                            <img id='img1' src={img1} alt="" />
                            <img id='img2' src={img2} alt="" />
                            <img id='img3' src={img3} alt="" />
                            <img id='img4' src={img4} alt="" />
                            <img id='img5' src={img5} alt="" />
                        </div>
                    </Col>
                    <Col className='right' md={6} >
                        <h1>What We Can Help You With</h1>
                        <Row>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />      
                                <h6>Neck Pain, Headaches and Back Pain</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Joint Pain and Arthritis</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Sport-Related Injuries</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Jaw Pain</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Vestibular / Balance Conditions</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                               <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Shoulder Pain</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>Knee Pain</h6>
                            </Col>
                            <Col className='facilities' sm={6}>
                                <SquareCheckBig size={40} color="#2f90c1" strokeWidth={1.75} />
                                <h6>And More</h6>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Section4;
