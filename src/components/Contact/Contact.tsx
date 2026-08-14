import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:ayushagnihotri2K23cse@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:ayushagnihotri2K23cse@gmail.com">ayushagnihotri2K23cse@gmail.com</a>
        </div>
        <div>
        <a href="tel:+917268989465"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+917268989465">(+91) 9336919391</a>
        </div>  
      </div>
      <Form></Form>
    </Container>
  )
}