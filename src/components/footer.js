import React from "react"; 
import './footer.css';


function FooterBJP() {
    return(
        
        
        
<footer>

<div className= "upper footerMain">


<div className="footerColumn"> 
			<nav>
				<ul className="footerChild">
					<p>COMPANY uwu</p>
					<li><a href="/about">About Us!</a> </li>
					<li><a href="/blog">Enamel Pins, for dummies</a></li>
				<li><a href="/blog">Use Cases</a></li>
				</ul>
			</nav>
		</div>

<div className="footerColumn">
			<nav>
				<ul className="footerChild">
					<p>SUPPORT</p>
					<li><a href="/faq">FAQ</a> </li>
					<li><a href="/contact">Contact Us</a></li>
                    <li><a href="/accessibilty">Accessibility Statement</a></li>
                    <li><a href="/">PromoCodes</a></li>
				</ul>
			</nav>
		</div>

<div className="footerColumn">
			<nav>
				<ul className="footerChild">
					<p>FOLLOW</p>
					<li><a href="/privacy-policy">Privacy Policy</a> </li>
					<li><a href="/terms">Terms of Service</a></li>
				</ul>
			</nav>
		</div>

</div>



<div className= "lower footerSecondary"> 

        <div className="footerChild">
          <span>© 2026 Brother Jonathan’s Pins n shit</span>
        </div>

      
</div>
       

      </footer>
    )
}

export default FooterBJP;
