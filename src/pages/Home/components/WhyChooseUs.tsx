import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Clock,
  Heart,
  Zap,
  CheckCircle,
  Users,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: Shield,
    title: 'Premium Fabric',
    description:
      'Heavyweight fabrics, clean stitching, and zero compromises. Built to last, built to stand out.',
    color: 'from-black to-gray-700',
    bgColor: 'bg-gray-100',
    textColor: 'text-black'
  },
  {
    icon: Zap,
    title: 'Street-First Design',
    description:
      'Designed for real street culture — inspired by music, art, and everyday hustle.',
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-red-50',
    textColor: 'text-red-600'
  },
  {
    icon: Clock,
    title: 'Limited Drops',
    description:
      'No mass production. Once it’s gone, it’s gone. We keep it exclusive.',
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  },
  {
    icon: Heart,
    title: 'Community Driven',
    description:
      'Built by the community, worn by the culture. You’re not a customer — you’re part of it.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600'
  },
];

const WhyChooseUs = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black text-white text-xs uppercase tracking-widest mb-6">
            <CheckCircle className="w-4 h-4" />
            Why TDA
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-black">
            Built for the Streets
          </h2>

          <p className="mt-5 text-black/70 max-w-3xl mx-auto text-lg">
            TDA Collections isn’t fast fashion.  
            It’s culture, confidence, and quality — stitched together.
          </p>
        </motion.div>

        {/* FEATURES */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl p-8 border border-black/10 shadow-sm hover:shadow-xl transition-all h-full">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-black mb-3">
                  {feature.title}
                </h3>

                <p className="text-black/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-black text-white text-xs uppercase tracking-widest mb-6">
            <Users className="w-4 h-4" />
            Join the Culture
          </div>

          <h3 className="text-3xl md:text-4xl font-extrabold text-black mb-6">
            This Is Not Fashion.  
            This Is Identity.
          </h3>

          <p className="text-black/70 text-lg max-w-2xl mx-auto mb-10">
            Thousands already wear TDA.  
            The question is — will you?
          </p>

          <motion.button
            onClick={() => navigate('/products')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full text-lg font-bold uppercase tracking-wide shadow-xl"
          >
            <Zap className="w-5 h-5" />
            Shop the Drop
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
