import React from 'react';
import SignupForm from './SignupForm';
import CollapsibleContainer from '../components/CollapsibleContainer';

function HomePageBJP({ paperImageTexture }) {

  return (
    <>
{/*HOOK (Big ideas bigger problems pin for everyone one and their mother) ---------------------------------------------------------------------------*/}
        <div className="hook"> 
          <h1 className="hookColumnA" >BIG IDEAS</h1>, 
          <h1 className="hookColumnB" >Small Batches</h1> ,
          <h1 className="hookColumnC" > Custom Pins For Everyone</h1>
        </div>      

{/*Start of Main SECTION ----triple column intro-----------------------------------------------------------------------*/}
        <div style={{ height: '0px' }}></div>
        <main className='main' id="content" style={paperImageTexture}>

      <div className='mainFormContainer'>
        <div className='innerFormContainer'>
            <h1> MOQ of 1? Yep! </h1>
                <br></br><br></br>
                <h2>Forget the 50-pin minimums. 
                <br></br><br></br>We believe every design deserves to be a pin, 
                even if you just want one for yourself!
                <br></br><br></br>Give your boyscout troop a custom gold star or some shit.
                </h2>
            
        </div>

        <div className='innerFormContainer'>
              <h1 style={{}}>
                Artist-First Pricing</h1>
                <br></br><br></br>
                <h2>We undercut the "big guys" so you can keep your profits. 
                <br></br><br></br>Perfect for memorializing grandma's new ai slop or even independent creators looking to prototype.</h2>
        </div>

          <div className='innerFormContainer'>
            <h1 style={{}}>
                Peppy <i>and</i> Personal </h1><br></br><h2>No Robots Here!</h2>
                
                <h2>... Well except for the one we built. 
                  <br></br><br></br>We’re a small team that gets just as excited about your designs as you do!
                  
                  <br></br><br></br>*editors note* I'm jonathans personal keyboard monkey and he doesnt pay me enough to be peppy.
                  </h2>
        </div>
      </div>

{/*SECTION 01------fuckin idunno yet---------------------------------------------------------------------*/}

          <section className="welcome">
            <h1 style={{ fontFamily: "'Anton', sans-serif", color: '#402004', paddingTop: '5vh'}}>
              Brother Jonathan’s Pins - we're burning money like the rapture was yesterday.
            </h1>
            <p style={{textAlign: 'center', marginTop: '20px'}}>Individual artists and small-batch custom produgkhjgkhj- MOQ of 1!</p>
          </section>

       
{/*FAQ SECTION -------trying out FAQ containers--------------------------------------------------------------------*/}
          <div className="main">
              <CollapsibleContainer title="Wait, can i really order just ONE pin?">
                <p>Fuck ye u stupid bitch! We saw everyone demanding stupid huge order quanitities and thought, jesus fucking christ i bet we can steal some market space here. Whether its a single prototype or a bachlorette party, we got you covered!</p>
              </CollapsibleContainer>

              <CollapsibleContainer title="Why are y'all cheaper than Wizard Pins or EnamelPins.com?">
                <p>LEAN Baby! We trimmed off all the fat that employing chinese middle men causes. Focusing on small artists and individual we have literally no overhead so we're able to pass on those savigns to you babydoll.</p>
              </CollapsibleContainer>
              
              <CollapsibleContainer title="What is Soft Enamel anyways?">
                <p>Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself.Kill urself. </p>
              </CollapsibleContainer>

              <CollapsibleContainer title="How long until my pin arrives?">
                <p>Great things take time! Good thing we're below average. That puppy is gonna arrive in like 2 weeks or else my name isn't brother big cock johnny.</p>
              </CollapsibleContainer>
          </div>

{/*CONTACTS SECTION ---------------------------------------------------------------------------*/}

          <div>
            <h3 style={{margin: '20px'}}> Let's chat! We're all ears!  ... and Pins hyuck hyuck. </h3>
            <button className='innerFormContainer'> gahhhh</button>

            <h4 style={{margin: '20px'}}>We usually get back to you faster than enamal can dry, but give us 24 hours just in case!</h4>

          </div>


{/*Andrews jerkoff SECTION ---------------------------------------------------------------------------*/}

          <section>
          <div className="innerFormContainer">
             <h1>Help me make your designs into reality!</h1>   

              <p>I am a manufacturing engineer of five years from Texas A&M. I want to affordably make your personalized enamel pins for loved ones, artwork, events, & clubs.
              I have spent the last few years prototyping a novel process for enamel pin manufacturing. If you want a service that can for just a lunch:
              Display custom nametags and personal membership.
              Display your own artwork.
              Create custom badges.
              Promote community, church, or business events.
              Order completely customized pins for a large group.  </p>

              <h1>What is an enamel pin?</h1>
              <p1>u know what a fuckin pin is.</p1>

              <h1>What makes my production different?</h1>
              <p1>My manufacturing process specializes in small batches. With it:
                Each new design will start at less than $25 rather than $80+!
                Volume discounts even for orders with many independent designs.
                Designs can be larger and more intricate than traditional manufacturing offers.
                Quick turn-around times - your order at your door in under a month.
                Stateside manufacturing. No waits, tariffs, & costs from overseas shipping.
                Ability to drop-ship. Small online businesses can offer designs with no inventory costs!</p1>

              <h1>What does Brother Jonathan’s need help with?</h1>
              <p1>I will be running a small crowd-funder – raising money through preorders. I want to setup a manufactory in the United States and prove there is consumer interest in my vision.
If you would like to help me, register your email address above. I will use your information only to alert you about our campaign.</p1>

              </div>
          </section>

{/*Please-signup-i-will-go-severely-in-debt-casue-of-this-man-SECTION ---------------------------------------------------------------------------*/}

          <section>
            <div className="main innerFormContainer">
                <SignupForm />
                </div>
          </section>
            




        </main>
    </>
  );
}

export default HomePageBJP;