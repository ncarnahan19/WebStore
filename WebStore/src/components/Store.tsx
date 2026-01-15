import "./Store.css"

function Store() {
    return (
    <>
    <div className="upperMenuSpace">
        asdf
    </div>
    <div className="upperMenuSpace">
        asdf
    </div>

        <div className="w3-black upperMenuSpace">
            <div className="w3-container w3-content w3-padding-64">
            <h2 className="w3-wide w3-center">store</h2>
            <p className="w3-opacity w3-center"><i>try your wares</i></p><br></br>
                
                <div className="w3-third w3-margin-bottom">
                <img src="src/assets/dawiz.jpg" alt="Smiting" className="w3-hover-opacity img_size img_style"/>
                <div className="w3-container w3-white">
                    <p><b>Smiting</b></p>
                    <p className="w3-opacity">$31.67</p>
                    <p>Praesent tincidunt sed tellus ut rutrum sed vitae justo.</p>
                    <button className="w3-button w3-black w3-margin-bottom" >Buy</button>
                </div>
                </div>
                <div className="w3-third w3-margin-bottom">
                <img src="src/assets/Gnome.jpg" alt="Fool's Errand"  className="w3-hover-opacity img_size img_style"/>
                <div className="w3-container w3-white">
                    <p><b>Fool's Errand</b></p>
                    <p className="w3-opacity">$3000</p>
                    <p>Praesent tincidunt sed tellus ut rutrum sed vitae justo.</p>
                    <button className="w3-button w3-black w3-margin-bottom">Buy</button>
                </div>
                </div>
                <div className="w3-third w3-margin-bottom">
                <img src="src/assets/dawiz.jpg" alt="San Francisco"className="w3-hover-opacity img_size img_style"/>
                <div className="w3-container w3-white">
                    <p><b>Decking</b></p>
                    <p className="w3-opacity">By Estimate</p>
                    <p>Praesent tincidunt sed tellus ut rutrum sed vitae justo.</p>
                    <button className="w3-button w3-black w3-margin-bottom">Get Estimate</button>
                </div>
                </div>
            </div>  

        </div>

    </>
    );
}

export default Store;