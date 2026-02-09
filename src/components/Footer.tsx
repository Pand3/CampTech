import FooterOption from "./footerComp/FooterOptions"
import { FaLinkedin } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FaTwitter } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
export default function Footer(){
    return(
        <footer className="bg-[#1f1d1d] text-white p-4 pt-10">
            <div className="container md:mx-auto">
                <nav className="mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                    <FooterOption title="Company" options={["About us", "Careers"]}/>
                    <FooterOption title="Support" options={["Help center / FAQs", "Shipping & Delivery","Returns & Exchanges","Contact Us"]}/>
                    <FooterOption title="Legal" options={["Privacy Policy", "Terms of Service","Cookie Policy"]}/>
                    <FooterOption title="Resources" options={["Blog", "Guides","Partners","Affiliates"]}/>
                </nav>
                <p className="text-center mt-10">&copy; 2023 E-Commerce. All rights reserved.</p>
            </div>
            <div className="text-center mt-4 text-lg flex justify-center gap-6">
                <span><FaLinkedin className="hover:cursor-pointer"></FaLinkedin></span>
                <span><CiFacebook className="hover:cursor-pointer"></CiFacebook></span>
                <span><FaTwitter className="hover:cursor-pointer"></FaTwitter></span>
                <span><CiInstagram className="hover:cursor-pointer"></CiInstagram></span>
            </div>
        </footer>
    )
}

{/* <FooterOption title="Company" options={["About us", "Careers"]}/> */}