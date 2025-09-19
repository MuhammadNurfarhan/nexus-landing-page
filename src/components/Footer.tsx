"use client"
import Link from 'next/link'
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              NEXUS
            </h3>
            <p className="text-slate-400 mb-4">
              Providing innovative solutions since 2015. We help businesses thrive in the digital age.
            </p>
            <div className="flex space-x-4">
              <Link href="https://facebook.com" target="_blank" className="text-slate-400 hover:text-blue-500 transition-colors" aria-label="Facebook">
                <FaFacebookF className="w-5 h-5" />
              </Link>
              <Link href="https://twitter.com" target="_blank" className="text-slate-400 hover:text-blue-500 transition-colors" aria-label="Twitter">
                <FaTwitter className="w-5 h-5" />
              </Link>
              <Link href="https://linkedin.com" target="_blank" className="text-slate-400 hover:text-blue-500 transition-colors" aria-label="LinkedIn">
                <FaLinkedinIn className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-slate-400 hover:text-[#2563eb] transition-colors">About</Link></li>
              <li><Link href="#services" className="text-slate-400 hover:text-[#2563eb] transition-colors">Services</Link></li>
              <li><Link href="#team" className="text-slate-400 hover:text-[#2563eb] transition-colors">Team</Link></li>
              <li><Link href="#contact" className="text-slate-400 hover:text-[#2563eb] transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="text-slate-400 hover:text-[#2563eb] transition-colors">Web Development</Link></li>
              <li><Link href="#services" className="text-slate-400 hover:text-[#2563eb] transition-colors">Mobile Apps</Link></li>
              <li><Link href="#services" className="text-slate-400 hover:text-[#2563eb] transition-colors">UI/UX Design</Link></li>
              <li><Link href="#services" className="text-slate-400 hover:text-[#2563eb] transition-colors">Digital Marketing</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <address className="text-slate-400 not-italic">
              <p className="mb-2">123 Business Street</p>
              <p className="mb-2">City, State 12345</p>
              <p className="mb-2">Phone: +1 (555) 123-4567</p>
              <p>Email: info@nexus.com</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} NEXUS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}