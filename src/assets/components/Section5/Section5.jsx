import img1 from '../../../assets/jpgs/Section5/Patient-centred Care.webp'
import img2 from '../../../assets/jpgs/Section5/Professionalism.webp'
import img3 from '../../../assets/jpgs/Section5/Honesty.webp'
import img4 from '../../../assets/jpgs/Section5/Community.webp'
import img5 from '../../../assets/jpgs/Section5/Knowledge.webp'
import { Col, Container, Row } from 'react-bootstrap'
const Section5 = () => {
    return (
        <div className='Section5'>
            <Container>
                <h1>Core Values</h1>
                <p>In order to achieve the highest quality of care, we live by our core values of….</p>
                <Row>
                    <Col>
                        <img src={img1} alt="" />
                        <h5>Patient-centred Care</h5>
                    </Col>
                    <Col>
                        <img src={img2} alt="" />
                        <h5>Professionalism</h5>
                    </Col>
                    <Col>
                        <img src={img3} alt="" />
                        <h5>Honesty</h5>
                    </Col>
                    <Col>
                        <img src={img4} alt="" />
                        <h5>Community</h5>
                    </Col>
                    <Col>
                        <img src={img5} alt="" />
                        <h5>Knowledge</h5>
                    </Col>


                </Row>
            </Container>
        </div>
    );
}

export default Section5;
