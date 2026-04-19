import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
const About: React.FC = () => {
  const storyRef = useRef(null);
  const missionRef = useRef(null);
  const processRef = useRef(null);
  const isStoryInView = useInView(storyRef, {
    once: true,
    amount: 0.3
  });
  const isMissionInView = useInView(missionRef, {
    once: true,
    amount: 0.3
  });
  const isProcessInView = useInView(processRef, {
    once: true,
    amount: 0.3
  });
  return (
    <main className="pt-20 pb-16 bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70 z-10" />
        <img
          src="https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
          alt="3D Printing"
          className="absolute inset-0 w-full h-full object-cover" />
        
        <div className="container mx-auto px-4 h-full relative z-20 flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About Shilp Sahayak
            </h1>
            <p className="text-xl text-white opacity-90">
              Transforming ideas into reality through innovative 3D printing
              solutions
            </p>
          </div>
        </div>
      </section>
      {/* Our Story */}
      <section ref={storyRef} className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{
                  opacity: 0,
                  x: -30
                }}
                animate={
                isStoryInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.6
                }}>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <div className="prose text-gray-600">
                  <p>
                    Founded in 2018, Shilp Sahayak began with a simple mission:
                    to make custom 3D printing accessible to everyone. What
                    started as a small workshop with a single printer has grown
                    into a full-service design and manufacturing studio.
                  </p>
                  <p>
                    Our founder, Arjun Sharma, discovered 3D printing while
                    studying industrial design and was fascinated by its
                    potential to revolutionize personalized manufacturing. After
                    years of research and experimentation, he established Shilp
                    Sahayak to bridge the gap between advanced technology and
                    everyday consumers.
                  </p>
                  <p>
                    The name "Shilp Sahayak" combines the Sanskrit word for
                    "craft" or "art" with "assistant," reflecting our commitment
                    to helping people bring their creative visions to life.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  x: 30
                }}
                animate={
                isStoryInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.6,
                  delay: 0.2
                }}
                className="rounded-lg overflow-hidden shadow-lg">
                
                <img
                  src="https://images.unsplash.com/photo-1581093196277-9f608bb3b1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="Our workshop"
                  className="w-full h-full object-cover" />
                
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Our Mission */}
      <section ref={missionRef} className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{
                  opacity: 0,
                  x: -30
                }}
                animate={
                isMissionInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.6,
                  delay: 0.2
                }}
                className="md:order-2">
                
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <div className="prose text-gray-600">
                  <p>
                    At Shilp Sahayak, we believe that everyone should have
                    access to the transformative power of 3D printing. Our
                    mission is to democratize custom manufacturing by providing
                    high-quality, affordable 3D printed products and an
                    intuitive design experience.
                  </p>
                  <p>
                    We're committed to sustainability in all aspects of our
                    business. We use eco-friendly materials whenever possible
                    and continuously optimize our processes to reduce waste. By
                    producing items on-demand, we eliminate the need for excess
                    inventory and minimize our environmental footprint.
                  </p>
                  <p>
                    Our team is dedicated to innovation, quality, and customer
                    satisfaction. We're constantly exploring new technologies
                    and materials to expand what's possible with 3D printing and
                    bring even more creative options to our customers.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  x: 30
                }}
                animate={
                isMissionInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.6
                }}
                className="md:order-1 rounded-lg overflow-hidden shadow-lg">
                
                <img
                  src="https://images.unsplash.com/photo-1581093196855-8b8d8093d5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="3D printing in action"
                  className="w-full h-full object-cover" />
                
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Our Process */}
      <section ref={processRef} className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={
              isProcessInView ?
              {
                opacity: 1,
                y: 0
              } :
              {}
              }
              transition={{
                duration: 0.6
              }}
              className="text-center mb-12">
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Process
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From concept to creation, we've refined every step of our
                process to ensure quality, precision, and customer satisfaction.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
              {
                title: 'Design',
                description:
                'Upload your design or work with our team to create a custom 3D model that meets your specifications.',
                icon: 'https://images.unsplash.com/photo-1581094488379-6a10d04c0f04?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                delay: 0
              },
              {
                title: 'Print',
                description:
                'We use state-of-the-art 3D printers and premium materials to bring your design to life with precision and quality.',
                icon: 'https://images.unsplash.com/photo-1581093196464-fdb42bec2f99?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                delay: 0.2
              },
              {
                title: 'Deliver',
                description:
                'After thorough quality checks, we carefully package and ship your custom creation directly to your doorstep.',
                icon: 'https://images.unsplash.com/photo-1581093198572-eb932d06bc6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
                delay: 0.4
              }].
              map((step, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={
                isProcessInView ?
                {
                  opacity: 1,
                  y: 0
                } :
                {}
                }
                transition={{
                  duration: 0.6,
                  delay: step.delay
                }}
                className="bg-white rounded-lg shadow-sm overflow-hidden">
                
                  <div className="h-48 overflow-hidden">
                    <img
                    src={step.icon}
                    alt={step.title}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our passionate team of designers, engineers, and makers are
                dedicated to bringing your ideas to life.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
              {
                name: 'Arjun Sharma',
                role: 'Founder & CEO',
                image: 'https://randomuser.me/api/portraits/men/32.jpg'
              },
              {
                name: 'Priya Patel',
                role: 'Lead Designer',
                image: 'https://randomuser.me/api/portraits/women/44.jpg'
              },
              {
                name: 'Vikram Singh',
                role: '3D Printing Specialist',
                image: 'https://randomuser.me/api/portraits/men/62.jpg'
              },
              {
                name: 'Ananya Gupta',
                role: 'Customer Experience',
                image: 'https://randomuser.me/api/portraits/women/68.jpg'
              }].
              map((member, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}
                className="bg-white rounded-lg shadow-sm overflow-hidden">
                
                  <div className="h-64 overflow-hidden">
                    <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-blue-600">{member.role}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>);

};
export default About;