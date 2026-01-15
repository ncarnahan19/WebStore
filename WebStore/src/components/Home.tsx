// src/components/Home.js
import Slideshow from './Slideshow'
import "./Home.css"

    function home() {
      
      return (
        <>
        <div>

          <div className='slide_cont'>
            <Slideshow/>
          </div>

          <div className='test_junk w3-container w3-content w3-center w3-padding-64'>
            <h2 className='w3-wide'>lil bout us...</h2>
            <p>WE AINT PLAYIN</p>
            <p className='paragraph'>thouest shoeth up in thyne hood and smite thee before redoing your decking to thine most pristine fashion. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h1>da fellas</h1>
            <div className='w3-row w3-padding-32'>
              <div className="w3-third ">
                <p>James Reginald the 3rd</p>
                <img src='src/assets/pic_construction_annapolis.jpg' className="w3-round w3-margin-bottom bot_img" alt="Random Name"/>
              </div>

              <div className="w3-third">
                <p className='w3-width-style'>Dave</p>
                <img src='src/assets/Blueprint.jpg' className="w3-round w3-margin-bottom bot_img"  alt="Random Name"/>
              </div>

              <div className="w3-third">
                <p>Roofus</p>
                <img src='src/assets/scaff.jpg' className="w3-round w3-margin-bottom bot_img" alt="Random Name"/>
              </div>
            </div>
          </div>

        </div>  
        </>
      );
    }

    export default home;