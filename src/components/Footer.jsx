import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";





const Footer=()=> {
  return (
    <div className='bg-dark text-center text-light p-5'>
      <h3>Contact Us</h3>
      <h6 className='mt-4'><CiMail className='fs-4' /> y@gmail.com</h6>
      <h6><FaPhoneAlt />  7756308321</h6>
      <br />
      <h4><FaWhatsapp />  <FaInstagram />  <FaXTwitter /> </h4>
    </div>
  )
}

export default Footer
