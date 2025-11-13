import { Badge } from "react-bootstrap";
import fac from "/img/fac.png";
import instar from "/img/instar.png";

const AppFooter = () => {
    return ( 
        <>
            <div className="d-flex ">
                <Badge bg="secondary" className="fs-8"><h5>SPU</h5></Badge>
                <h3>-</h3>
                <Badge bg="secondary" className="fs-8"><h5>SIT</h5></Badge>
                <h3>-</h3>
                <Badge bg="secondary" className="fs-8"><h5>CSI</h5></Badge>
            </div>
            
                <a href="https://www.instagram.com/_rxttenhack/"  target="_blank"><img src={instar} style={{ width: '26px', height: '26px' }}/></a> 
                <a href="https://www.facebook.com/nattapong.jullaruji/"  target="_blank"><img src={fac} style={{ width: '40px', height: '40px' }}/></a> 
        </>
    )
}
 
export default AppFooter;