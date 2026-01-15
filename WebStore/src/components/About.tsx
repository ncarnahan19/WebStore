import "./About.css"

function About() {
    return (
    <>
        <div className="upperMenuSpace">
            asdf
        </div>
        <div className="upperMenuSpace">

            <h2>About Us</h2>

            <p className="paragraphStyle"> 
                We are a silly little building company making your dreams come true!
                We use the finest dark magic to set your concrete and smite your enemies.
                We drink da byeah and drive da steed (ford focus) to da jobsite, rain or shine.
                All for one flat rate!  
            </p>

            <h3>We do...</h3>

            <ul className="compactList">
                <li>smiting</li>
                <li>cursing</li>
                <li>fool's errands</li>
                <li>drywall</li>
                <li>moulding</li>
                <li>electrical</li>
                <li>...and more!</li>
            </ul>
            <br></br>
            <a href="./ContactUs">Contact us to learn more!</a>
        </div>  
    </>
    );
}

export default About;