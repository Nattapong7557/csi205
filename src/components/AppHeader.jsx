import "./addheader.css";
import csilogo from "/img/csilogo.png";

const AppHeader = () => {
    return ( 
        <>  
            <div>
                <img src={csilogo} className="appheader"/>
            </div>
            <h1>CSI 205การพัฒนาโปรแกรมส่วนหน้า</h1>
        </>
     );
}
 
export default AppHeader;