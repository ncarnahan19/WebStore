import "./Menu.css"

function Menu() {

    var topNavClassName = "topnav"


    if (topNavClassName === "topNav")
    {
        topNavClassName += " responsive";
    }
    else 
    {
        topNavClassName = "topnav";
    }

    return (
        <>
            <div className={topNavClassName} id="myTopnav">
                <a href="/"><img src="./public/vite.svg" alt="home"></img></a>
                <a href="/About">about</a>
                <a href="/Store">store</a>
                <a href="/ContactUs">contact us</a>

            </div>

        </>

    );
}

export default Menu;