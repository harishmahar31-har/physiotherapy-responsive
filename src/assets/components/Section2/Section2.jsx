import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import img1 from '../../../assets/jpgs/Section2/lpic.webp'
import img2 from '../../../assets/jpgs/Section2/rpic1.webp'
import img3 from '../../../assets/jpgs/Section2/rpic2.webp'

const Section2 = () => {
    return (
        <div className='Section2'>
            <Container>
                <Row className=''>
                    <Col className='leftContent' md={6}>
                        <h1>About Cornerstone Physiotherapy</h1>
                        <p>Cornerstone Physiotherapy’s governing principle is to deliver the highest quality of care that is accessible to everyone. </p>
                        <p>Our dedicated team of physiotherapists achieve this by providing an individual-specific approach to healthcare, ensuring each patient receives the personalised care they deserve.</p>
                    </Col>
                    <Col md={6}>
                        <Row className='rightContent'>
                            <Col className='lpic'>
                                <img className='img1'  src={img1} alt="" />
                            </Col>
                            <Col className='rpic '>
                                <img className='img2'  src={img2} alt="" />
                                <img className='img3'  src={img3} alt="" />
                            </Col>
                        </Row>

                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Section2;
