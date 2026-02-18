import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  const links = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
  ];

  const helpLinks = [
    { name: 'Shipping Information', href: '/shipping' },
    { name: 'Payment Options', href: '/payment' },
    { name: 'Customer Support', href: '/support' },
  ];

  return (
    <footer className="bg-white py-12 px-6 md:px-16 border-t border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Section 1: Logo & Address */}
        <div className="flex flex-col gap-6">
          <div className="relative w-32 h-20">
            <Image 
              src="/logo.png" // Apni logo file ka path yahan rakhein
              alt="Interior Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="text-gray-800 text-sm leading-relaxed max-w-[250px]">
            <p>2nd Floor, Sunrise Complex</p>
            <p>CG Road, Navrangpura</p>
            <p>Ahmedabad, Gujarat 380009</p>
            <p>India</p>
            <p className="mt-4 font-medium">+91 12345 89670</p>
          </div>
        </div>

        {/* Section 2: Links (Mapped) */}
        <div>
          <h3 className="text-gray-500 font-medium mb-6">Links</h3>
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-black font-semibold hover:text-gray-600 transition">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 3: Help (Mapped) */}
        <div>
          <h3 className="text-gray-500 font-medium mb-6">Help</h3>
          <ul className="flex flex-col gap-4">
            {helpLinks.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="text-black font-semibold hover:text-gray-600 transition">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 4: Newsletter */}
        <div>
          <h3 className="text-gray-500 font-medium mb-6">Newsletter</h3>
          <div className="relative flex items-center border-b-2 border-black pb-2">
            <input 
              type="email" 
              placeholder="Enter Your Email" 
              className="bg-transparent outline-none w-full text-gray-500 placeholder:text-gray-400 text-sm"
            />
            <button className="ml-2">
              <Image 
                src="/send-icon.png" // Apni send png ka path yahan rakhein
                alt="Send"
                width={24}
                height={24}
                className="cursor-pointer"
              />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;