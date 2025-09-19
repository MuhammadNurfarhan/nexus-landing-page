"use client";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            About Our Company
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We are passionate about delivering exceptional results and building long-term partnerships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              Our Story
            </h3>
            <p className="text-slate-600 mb-6">
              Founded in 2015, our company has grown from a small startup to an industry leader. 
              We believe in the power of innovation and the importance of human connection in business.
            </p>
            <p className="text-slate-600 mb-6">
              Our mission is to provide cutting-edge solutions that help businesses thrive in the digital age. 
              We combine technical expertise with creative thinking to deliver results that exceed expectations.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-3xl font-bold text-[#2563eb]">500+</div>
                <div className="text-slate-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-3xl font-bold text-[#2563eb]">50+</div>
                <div className="text-slate-600">Team Members</div>
              </div>
            </div>
          </div>
          <div className="relative rounded-xl w-full h-96 overflow-hidden">
            <Image
              src="/images/about.webp"
              alt="About our company"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              fill
              priority  
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}