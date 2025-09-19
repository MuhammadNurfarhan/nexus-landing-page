import Image from "next/image"

const teamMembers = [
  {
    name: "John Doe",
    position: "CEO & Founder",
    image: "/images/team-john.webp",
    bio: "10+ years of industry experience leading successful projects."
  },
  {
    name: "Jane Smith",
    position: "CTO",
    image: "/images/team-jane.webp",
    bio: "Technology expert with a passion for innovation."
  },
  {
    name: "Mike Johnson",
    position: "Lead Developer",
    image: "/images/team-mike.webp",
    bio: "Full-stack developer specializing in modern web technologies."
  },
  {
    name: "Sarah Wilson",
    position: "Design Director",
    image: "/images/team-sarah.webp",
    bio: "Creative visionary with an eye for exceptional user experiences."
  }
]

export default function Team() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Meet Our Team
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Talented professionals dedicated to delivering excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="bg-slate-50 rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:bg-blue-200 transition-shadow duration-300 border border-slate-100"
            >
              <div className="relative bg-slate-200 w-full h-96">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-[#2563eb] font-medium mb-3">
                  {member.position}
                </p>
                <p className="text-slate-600 text-sm">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}