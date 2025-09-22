import React, { useEffect, useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Instagram, Mail, Phone, Trophy, Users, Target, Award, Zap, Star } from "lucide-react";
import heroSportsBg from "@/assets/hero-sports-bg.jpg";
import teamBgPattern from "@/assets/team-bg-pattern.jpg";
import contactBg from "@/assets/contact-bg.jpg";
import faculty1Image from "@/assets/faculty1.jpg";
import faculty2Image from "@/assets/faculty2.jpg";
import faceLogo from "@/assets/face-logo.png";
import vpNagasumukh from "@/assets/vp-nagasumukh.jpg";
import secAnish from "@/assets/sec-anish.jpg";
import assocYogesh from "@/assets/assoc-yogesh.jpg";
import assocjrGagan from "@/assets/assocjr-gagan.jpg";
import assocjrKeerthi from "@/assets/assocjr-keerthi.jpg";
import coordAniruddha from "@/assets/coord-aniruddha.jpg";
import coordShravani from "@/assets/coord-shravani.jpg";
import coordPurvi from "@/assets/coord-purvi.jpg";
import coordDushyanth from "@/assets/coord-dushyanth.jpg";
import coordAkshay from "@/assets/coord-akshay.jpg";
import coordVishal from "@/assets/coord-vishal.jpg";
import coordAshwin from "@/assets/coord-ashwin.jpeg";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

// Define form schema with Zod
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  query: z.string().min(10, { message: "Query must be at least 10 characters" }),
});

type FormData = z.infer<typeof formSchema>;

const SportsClub: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const currentTime = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      });
      const result = await emailjs.send(
        "service_ar1svra", // Hardcoded Service ID
        "template-zirpzkh", // Hardcoded Template ID
        {
          name: data.name,
          email: data.email,
          message: data.query,
          time: currentTime,
        },
        "pxlbzkqnfxzroabs" // Hardcoded App Password (new value without spaces)
      );
      toast.success("Message sent successfully!");
      reset();
      console.log("Email sent:", result.text);
    } catch (error: any) {
      toast.error("Failed to send message. Please try again.");
      console.error("EmailJS error details:", {
        status: error.status,
        text: error.text,
        message: error.message,
      });
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const MemberCard: React.FC<{ member: any; onClick: () => void }> = ({ member, onClick }) => (
    <Card
      className="card-hover cursor-pointer bg-gradient-to-br from-primary/8 to-secondary/8 border-primary/20 neon-border relative group"
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="p-8 text-center relative z-10">
        <div className="w-36 h-36 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-1 floating-animation">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <h3 className="font-bold text-xl text-foreground mb-3 hero-text">{member.name}</h3>
        <p className="text-primary font-semibold text-lg">{member.role}</p>
        <div className="absolute top-4 right-4">
          <Star className="w-6 h-6 text-secondary scale-on-hover" />
        </div>
      </div>
    </Card>
  );

  const ProfileSection: React.FC<{ member: any; isReversed: boolean }> = ({ member, isReversed }) => (
    <section id={member.id} className="py-20 px-4 max-w-7xl mx-auto relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-3xl"></div>
      <div className={`flex flex-col lg:flex-row items-center gap-16 relative z-10 ${isReversed ? "lg:flex-row-reverse" : ""}`}>
        <div className="lg:w-2/5">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-xl"></div>
            <div className="w-96 h-96 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-2 glow-effect relative">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </div>
        <div className="lg:w-3/5">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold hero-text mb-4 text-white">{member.name}</h2>
            <div className="flex items-center gap-4 mb-8">
              <p className="text-3xl text-primary font-semibold">{member.role}</p>
              <Zap className="w-8 h-8 text-secondary floating-animation" />
            </div>
            <p className="text-xl text-gray-300 leading-relaxed bg-gray-800/70 p-8 rounded-2xl border border-primary/20 backdrop-blur-sm">
              {member.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  // Mock data for the sports club
  const facultyMembers = [
    {
      id: "faculty1",
      name: "Prof KIRAN KUMAR A",
      role: "Coordinator",
      image: faculty1Image,
      bio: "Kiran Kumar A is a dedicated coordinator with extensive experience in sports management and student development. He brings innovative approaches to athletic programs and is committed to fostering excellence in both competitive sports and recreational activities across all disciplines.",
    },
    {
      id: "faculty2",
      name: "Dr PRASHANTH T",
      role: "Coordinator",
      image: faculty2Image,
      bio: "Prashanth is an experienced coordinator who specializes in team building and strategic sports planning. His leadership in organizing tournaments and managing athletic resources has significantly enhanced the sports culture and competitive spirit within the institution.",
    },
  ];

  const teamMembers = [
    { id: "vp1", name: "D NAGASUMUKH", role: "Vice President", image: vpNagasumukh, bio: "D Nagasumukh is a passionate sports and AI enthusiast who has captained REVA University Throwball team twice and represented his state at the school level. Known for his leadership, patience, and innovative mindset, he combines creativity with strong problem-solving and situation-handling abilities. His determination and positive attitude drive him to aim high and excel in diverse fields." },
    { id: "sec1", name: "ANISH KN", role: "Secretary", image: secAnish, bio: "Anish KN manages all administrative functions with outstanding organizational skills. His efficient coordination and communication abilities ensure smooth operations of events and maintain excellent relationships between all stakeholders." },
    { id: "assoc1", name: "KP YOGESH", role: "Associate", image: assocYogesh, bio: "KP Yogesh specializes in program coordination and member development. His dedication to creating inclusive sporting opportunities and his innovative approach to team building have significantly enhanced the club's community impact." },
    { id: "assocjr1", name: "GAGAN G", role: "Associate Junior", image: assocjrGagan, bio: "Gagan G focuses on member engagement and event coordination. His enthusiastic approach and excellent interpersonal skills have greatly contributed to building a strong, supportive sports community within the club." },
    { id: "assocjr2", name: "KEERTHI", role: "Associate Junior", image: assocjrKeerthi, bio: "Keerthi coordinates outreach programs and member support initiatives. Her creative approach to engagement and commitment to fostering an inclusive environment have made sports accessible to students across all skill levels." },
    { id: "coord1", name: "ANIRUDDHA KO", role: "Coordinator", image: coordAniruddha, bio: "Aniruddha KO manages basketball and volleyball programs with exceptional strategic planning abilities. His technical expertise and motivational coaching style have elevated team performance to competitive excellence." },
    { id: "coord2", name: "SHRAVANI PRABHU", role: "Coordinator", image: coordShravani, bio: "Shravani Prabhu oversees track and field events with a focus on individual athletic development. Her personalized training methods and attention to detail have helped numerous athletes achieve personal bests." },
    { id: "coord3", name: "PURVI AGARWAL", role: "Coordinator", image: coordPurvi, bio: "Purvi Agarwal coordinates swimming and aquatic sports with emphasis on safety and skill development. Her comprehensive approach to water sports instruction has made these activities both safe and highly engaging." },
    { id: "coord4", name: "DUSHYANTH HI", role: "Coordinator", image: coordDushyanth, bio: "Dushyanth HI manages soccer and football programs with focus on tactical development and team dynamics. His strategic insights and leadership have significantly improved team coordination and performance." },
    { id: "coord5", name: "AKSHAY S", role: "Coordinator", image: coordAkshay, bio: "Akshay S coordinates racket sports including tennis and badminton. His analytical approach to game improvement and focus on mental strength have helped players advance to competitive levels." },
    { id: "coord6", name: "VISHAL", role: "Coordinator", image: coordVishal, bio: "Vishal oversees fitness programs and strength training initiatives. His scientific approach to physical conditioning and motivational coaching methods have optimized athletic performance across all sports." },
    { id: "coord7", name: "ASHWIN", role: "Coordinator", image: coordAshwin, bio: "Ashwin manages recreational sports and community outreach programs. His inclusive approach ensures that students of all athletic backgrounds can participate meaningfully in sports activities and develop their potential." },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-primary/20 to-transparent rounded-full blur-xl floating-animation"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-gradient-to-r from-secondary/20 to-transparent rounded-full blur-xl floating-animation" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-accent/20 to-transparent rounded-full blur-xl floating-animation" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Hero Section */}
      <section
        className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative parallax-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${heroSportsBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Animated Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 animate-pulse"></div>

        <div className={`mb-8 relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h1 className="text-6xl font-bold text-white mb-8 hero-text">FACE 2025-26</h1>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-60 group-hover:opacity-80 transition-opacity duration-500 blur-xl"></div>
            <div className="w-80 h-80 mx-auto mb-8 rounded-full bg-white/10 p-4 glow-effect backdrop-blur-sm relative">
              <img src={faceLogo} alt="FACE Sports Club Logo" className="w-full h-full object-contain floating-animation" />
            </div>
          </div>

          <h2 className="text-7xl font-bold text-white mb-6">Sports Club</h2>
        </div>

        <p className={`text-2xl text-white/90 max-w-4xl mb-12 relative z-10 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          Excellence in Athletics • Unity in Spirit • Champions in Character
        </p>

        <Button
          onClick={() => scrollToSection("faculty-section")}
          className={`bg-gradient-to-r from-primary via-secondary to-accent hover:from-primary-glow hover:to-secondary-glow transition-smooth glow-effect relative z-10 text-lg px-8 py-4 scale-on-hover ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ transitionDelay: "600ms" }}
        >
          <Trophy className="w-6 h-6 mr-3" />
          Meet Our Champions
        </Button>
      </section>

      {/* Faculty Section */}
      <section
        id="faculty-section"
        className="py-24 px-4 relative bg-gray-900"
        style={{
          backgroundImage: `linear-gradient(rgba(17,24,39,0.95), rgba(31,41,55,0.97)), url(${teamBgPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold hero-text mb-6 text-white">Our Faculty Leaders</h2>
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
              Meet the visionary leaders who guide our athletic excellence and inspire champions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {facultyMembers.map((faculty, index) => (
              <div
                key={faculty.id}
                className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <MemberCard member={faculty} onClick={() => scrollToSection(faculty.id)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section
        className="py-24 px-4 relative bg-gray-800"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(31,41,55,0.95), rgba(55,65,81,0.95))`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div className="max-w-8xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold hero-text mb-6 text-white">Student Leadership Team</h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto">
              Our dedicated student leaders who drive passion, excellence, and team spirit across all sports disciplines
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={member.id}
                className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <MemberCard member={member} onClick={() => scrollToSection(member.id)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Profiles */}
      <div
        className="relative bg-gray-900"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(17,24,39,0.98), rgba(31,41,55,0.98)), url(${teamBgPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-secondary/10"></div>

        {/* Faculty Profiles */}
        {facultyMembers.map((faculty, index) => (
          <ProfileSection key={faculty.id} member={faculty} isReversed={index % 2 === 1} />
        ))}

        {/* Team Member Profiles */}
        {teamMembers.map((member, index) => (
          <ProfileSection key={member.id} member={member} isReversed={(facultyMembers.length + index) % 2 === 1} />
        ))}
      </div>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 px-4 relative"
        style={{
          backgroundImage: `url(${contactBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#1a202c", // Fallback dark color
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div className="absolute inset-0 bg-black/70"></div> {/* Stronger overlay to cover white */}

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-2xl text-white/80 max-w-3xl mx-auto">
              Ready to join our championship team? Contact us and become part of something extraordinary
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <Card className="p-10 card-hover backdrop-blur-sm border-primary/30 neon-border" style={{ background: "rgba(26, 32, 44, 0.8)" }}>
              <h3 className="text-3xl font-bold mb-8 text-white hero-text">Contact Us</h3>
              <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <Input
                  placeholder="Your Name"
                  {...register("name")}
                  className="border-primary/50 focus:border-primary bg-transparent text-white placeholder:text-white/60 text-lg py-4"
                />
                {errors.name && <p className="text-red-200 text-sm">{errors.name.message}</p>}
                <Input
                  type="email"
                  placeholder="Your Email"
                  {...register("email")}
                  className="border-primary/50 focus:border-primary bg-transparent text-white placeholder:text-white/60 text-lg py-4"
                />
                {errors.email && <p className="text-red-200 text-sm">{errors.email.message}</p>}
                <Textarea
                  placeholder="Your Query"
                  rows={5}
                  {...register("query")}
                  className="border-primary/50 focus:border-primary bg-transparent text-white placeholder:text-white/60 text-lg py-4"
                />
                {errors.query && <p className="text-red-200 text-sm">{errors.query.message}</p>}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:from-primary-glow hover:to-secondary-glow text-lg py-4 scale-on-hover"
                >
                  <Mail className="w-5 h-5 mr-3" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>

            <div className="flex flex-col justify-center">
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-8 text-white">Follow Our Journey</h3>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-primary/50 text-white bg-transparent hover:bg-primary/20 hover:text-white transition-smooth backdrop-blur-sm scale-on-hover text-lg py-4"
                    onClick={() => window.open("https://www.instagram.com/reva_cse_official?igsh=YWl4Zmc0NDVjbjN3", "_blank")}
                  >
                    <Instagram className="w-6 h-6 mr-3" />
                    @reva_cse_official
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-secondary/50 text-white bg-transparent hover:bg-secondary/20 hover:text-white transition-smooth backdrop-blur-sm scale-on-hover text-lg py-4"
                    onClick={() => window.open("https://www.instagram.com/face_reva?igsh=Mm9hMXQ1Y2toYnBi", "_blank")}
                  >
                    <Instagram className="w-6 h-6 mr-3" />
                    @face_reva
                  </Button>
                </div>
                {/* New Phone Numbers Section */}
                <div className="space-y-4 mt-6">
                  <h4 className="text-xl font-semibold text-white mb-4">Direct Contacts</h4>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-green-500/50 text-white bg-transparent hover:bg-green-500/20 hover:text-white transition-smooth backdrop-blur-sm scale-on-hover text-lg py-4"
                    onClick={() => window.open("tel:+91-XXXXXXXXXX", "_self")}
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Prof Kiran Kumar A: +91-XXXXXXXXXX
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-blue-500/50 text-white bg-transparent hover:bg-blue-500/20 hover:text-white transition-smooth backdrop-blur-sm scale-on-hover text-lg py-4"
                    onClick={() => window.open("tel:+91-9448794069", "_self")}
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    D Nagasumukh: +91-9448794069
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-purple-500/50 text-white bg-transparent hover:bg-purple-500/20 hover:text-white transition-smooth backdrop-blur-sm scale-on-hover text-lg py-4"
                    onClick={() => window.open("tel:+91-9480328855", "_self")}
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Anish KN: +91-9480328855
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SportsClub;