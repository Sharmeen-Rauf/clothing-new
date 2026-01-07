'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const footerSections = [
    {
      title: 'The Collection',
      links: [
        'Globemaster',
        'Constellation',
        'Diver 300M',
        'Aqua terra 150M',
        'Seamaster 300',
        'Planet Ocean 600M',
        'Moonwatch',
      ],
    },
    {
      title: 'Find your OMEGA',
      links: [
        "Women's Watches",
        "Men's Watches",
        'Gold Watches',
        'Chronograph Watches',
        'Dress Watches',
        'Dive Watches',
      ],
    },
    {
      title: 'Gift Ideas',
      links: [
        'Gifts for Her',
        'Gifts for Him',
        'Festive Gifts',
        '007 Essentials',
      ],
    },
    {
      title: 'Customer Service',
      links: [
        'Interventions and Prices',
        'Preserve your OMEGA',
        'Find a Service Center',
        'Order a Catalogue',
        'FAQ',
        'Glossary',
      ],
    },
  ];

  const socialLinks = [
    { name: 'Instagram', icon: '📷' },
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'YouTube', icon: '▶️' },
  ];

  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-4 py-16">
        {/* Newsletter */}
        <div className="mb-12 pb-12 border-b border-gray-800">
          <h3 className="text-2xl font-bold mb-4">Subscribe to our newsletter</h3>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-4 py-3 bg-gray-900 border border-gray-800 rounded focus:outline-none focus:border-omega-gold"
            />
            <button className="px-8 py-3 bg-omega-gold text-black font-semibold rounded hover:bg-yellow-500 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold mb-4 uppercase tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-gray-400 hover:text-omega-gold transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-between pt-8 border-t border-gray-800">
          <div className="flex items-center space-x-6">
            <span className="text-sm text-gray-400">Follow Us</span>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <button
                  key={social.name}
                  className="w-10 h-10 flex items-center justify-center border border-gray-800 rounded-full hover:border-omega-gold hover:text-omega-gold transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>
          <div className="text-sm text-gray-400">
            Copyright OMEGA SA. All rights reserved.
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-omega-gold transition-colors">
              Terms of Use
            </Link>
            <Link href="#" className="hover:text-omega-gold transition-colors">
              Conditions of Sale
            </Link>
            <Link href="#" className="hover:text-omega-gold transition-colors">
              Returns Policy
            </Link>
            <Link href="#" className="hover:text-omega-gold transition-colors">
              Privacy Notice
            </Link>
            <Link href="#" className="hover:text-omega-gold transition-colors">
              Cookie Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

