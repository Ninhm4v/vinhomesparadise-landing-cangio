import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { 
  MapPin, 
  Waves, 
  TreePine, 
  Building2, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X, 
  Star, 
  ShieldCheck, 
  Globe,
  ArrowRight,
  Play
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tổng quan', href: '#overview' },
    { name: 'Vị trí', href: '#location' },
    { name: 'Tiện ích', href: '#amenities' },
    { name: 'Sản phẩm', href: '#products' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-4" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-dark rounded-full flex items-center justify-center text-gold font-bold text-xl">V</div>
          <span className={cn(
            "font-serif text-xl font-bold tracking-wider",
            isScrolled ? "text-emerald-dark" : "text-white"
          )}>VINHOMES GREEN PARADISE</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={cn(
                "text-sm font-medium uppercase tracking-widest hover:text-gold transition-colors",
                isScrolled ? "text-gray-700" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold hover:bg-yellow-600 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
            NHẬN BÁO GIÁ
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-emerald-dark" : "text-white"} /> : <Menu className={isScrolled ? "text-emerald-dark" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl md:hidden py-8 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-serif text-emerald-dark border-b border-gray-100 pb-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-emerald-dark text-white py-4 rounded-lg font-bold">
              NHẬN BÁO GIÁ NGAY
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/can-gio-coastal/1920/1080" 
          alt="Vinhomes Cần Giờ Coastal View" 
          className="w-full h-full object-cover scale-110 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/70"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">Biểu tượng sống mới tại Cần Giờ</span>
          <h1 className="text-5xl md:text-8xl font-serif text-white font-extrabold mb-6 leading-tight">
            VINHOMES <br />
            <span className="text-gradient-gold">GREEN PARADISE</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Khu đô thị lấn biển đẳng cấp thế giới, nơi giao hòa giữa thiên nhiên rừng ngập mặn và nhịp sống thượng lưu hiện đại.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-gold text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-600 transition-all flex items-center gap-2 group">
              Khám phá ngay <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass-morphism text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2">
              <Play size={20} fill="white" /> Xem Video
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-10 left-0 w-full hidden lg:block">
        <div className="container mx-auto px-6 flex justify-center gap-20">
          {[
            { label: "Quy mô", value: "2.870 ha" },
            { label: "Vốn đầu tư", value: "10 tỷ USD" },
            { label: "Bờ biển", value: "13 km" },
            { label: "Mật độ xanh", value: "55%" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-gold text-2xl font-bold font-serif">{stat.value}</div>
              <div className="text-white/60 text-xs uppercase tracking-widest mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Overview = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="overview" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Tổng quan dự án</span>
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-dark font-bold mb-8 leading-tight">
              Kỳ quan nghỉ dưỡng <br /> Giữa lòng thành phố biển
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Vinhomes Green Paradise Cần Giờ là dự án khu đô thị lấn biển quy mô lớn nhất Việt Nam, tọa lạc tại xã Long Hòa và thị trấn Cần Thạnh, huyện Cần Giờ. Với tổng diện tích lên đến 2.870 ha, dự án hứa hẹn trở thành một "Singapore thu nhỏ" tại Việt Nam.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <Building2 className="text-gold" />, title: "Chủ đầu tư", desc: "Tập đoàn Vingroup (Vinhomes)" },
                { icon: <MapPin className="text-gold" />, title: "Vị trí", desc: "Long Hòa, Cần Thạnh, Cần Giờ, TP.HCM" },
                { icon: <Star className="text-gold" />, title: "Loại hình", desc: "Biệt thự, Shophouse, Căn hộ, Condotel, Khách sạn" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-emerald-dark">{item.title}</h4>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/can-gio-aerial/800/1000" 
                alt="Aerial View of Project" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-emerald-dark p-8 rounded-2xl shadow-xl hidden md:block">
              <div className="text-gold text-4xl font-bold font-serif mb-1">2.870</div>
              <div className="text-white/80 text-sm uppercase tracking-widest">Hecta quy mô</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const amenities = [
    { icon: <Waves size={32} />, title: "Bãi biển nhân tạo", desc: "Hệ thống bãi biển cát trắng trải dài 13km." },
    { icon: <TreePine size={32} />, title: "Công viên rừng", desc: "Không gian xanh mát từ rừng ngập mặn Cần Giờ." },
    { icon: <Globe size={32} />, title: "Sân Golf 36 lỗ", desc: "Sân golf tiêu chuẩn quốc tế đẳng cấp thượng lưu." },
    { icon: <ShieldCheck size={32} />, title: "An ninh 24/7", desc: "Hệ thống an ninh thông minh đa lớp." },
    { icon: <Building2 size={32} />, title: "Trung tâm thương mại", desc: "Vincom Mega Mall với hàng ngàn thương hiệu." },
    { icon: <Star size={32} />, title: "Bến du thuyền", desc: "Nơi neo đậu của những du thuyền sang trọng." }
  ];

  return (
    <section id="amenities" className="py-24 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Tiện ích đặc quyền</span>
          <h2 className="text-4xl md:text-5xl font-serif text-emerald-dark font-bold mb-6">Thiên đường nghỉ dưỡng thực thụ</h2>
          <p className="text-gray-600">Mọi nhu cầu sống, làm việc và giải trí đều được đáp ứng trọn vẹn với hệ sinh thái tiện ích All-in-one đẳng cấp quốc tế.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className="text-xl font-bold text-emerald-dark mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const products = [
    {
      title: "Biệt thự đơn lập",
      image: "https://picsum.photos/seed/villa-luxury/600/400",
      desc: "Không gian sống riêng tư tuyệt đối bên bờ biển.",
      price: "Từ 30 tỷ VNĐ"
    },
    {
      title: "Shophouse thương mại",
      image: "https://picsum.photos/seed/shophouse/600/400",
      desc: "Vị trí đắc địa trên các trục đường huyết mạch.",
      price: "Từ 15 tỷ VNĐ"
    },
    {
      title: "Căn hộ cao cấp",
      image: "https://picsum.photos/seed/apartment/600/400",
      desc: "Tầm nhìn panorama ôm trọn vịnh biển xanh.",
      price: "Từ 3 tỷ VNĐ"
    }
  ];

  return (
    <section id="products" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Sản phẩm đầu tư</span>
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-dark font-bold">Kiệt tác kiến trúc ven biển</h2>
          </div>
          <button className="text-emerald-dark font-bold flex items-center gap-2 hover:text-gold transition-colors">
            Xem tất cả mặt bằng <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-4/3">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-emerald-dark">
                  Mới nhất
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-emerald-dark mb-2 group-hover:text-gold transition-colors">{product.title}</h3>
              <p className="text-gray-500 mb-4">{product.desc}</p>
              <div className="text-gold font-bold text-lg">{product.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: 'Biệt thự đơn lập',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // URL WEB APP TỪ GOOGLE APPS SCRIPT CỦA BẠN
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzHNjVehuELkLdWaJ0mQja-BzZX_tWRxY_rDFJaL8HNaXh0NSbomSX_E1b8qwirOpFpHA/exec";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Gửi dữ liệu qua Google Apps Script
      // Lưu ý: Trong môi trường thực tế, bạn cần URL Web App thật
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Dùng no-cors nếu Apps Script không cấu hình CORS đầy đủ
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Vì no-cors không trả về body, chúng ta giả định thành công nếu không có lỗi ném ra
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', product: 'Biệt thự đơn lập', message: '' });
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error("Lỗi gửi form:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-emerald-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-gray-50">
            <h2 className="text-4xl font-serif text-emerald-dark font-bold mb-6">Liên hệ tư vấn</h2>
            <p className="text-gray-600 mb-10">Để lại thông tin để nhận bảng giá chi tiết, chính sách bán hàng và tham quan thực tế dự án.</p>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-emerald-dark mb-2">Họ và tên</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" 
                    placeholder="Nguyễn Văn A" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-dark mb-2">Số điện thoại</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" 
                    placeholder="090x xxx xxx" 
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-emerald-dark mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" 
                    placeholder="example@gmail.com" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-dark mb-2">Sản phẩm quan tâm</label>
                  <select 
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  >
                    <option>Biệt thự đơn lập</option>
                    <option>Biệt thự song lập</option>
                    <option>Shophouse thương mại</option>
                    <option>Căn hộ cao cấp</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-emerald-dark mb-2">Lời nhắn (Tùy chọn)</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 h-32 focus:outline-none focus:border-gold transition-colors" 
                  placeholder="Tôi muốn nhận thông tin về biệt thự đơn lập..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status === 'loading'}
                className={cn(
                  "w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2",
                  status === 'loading' ? "bg-gray-400 cursor-not-allowed" : "bg-emerald-dark text-white hover:bg-teal-dark hover:shadow-emerald-dark/20"
                )}
              >
                {status === 'loading' ? "ĐANG GỬI..." : "GỬI YÊU CẦU NGAY"}
              </button>

              {status === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-green-100 text-green-700 rounded-lg text-center font-medium">
                  Cảm ơn bạn! Thông tin đã được gửi thành công.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-red-100 text-red-700 rounded-lg text-center font-medium">
                  Có lỗi xảy ra. Vui lòng thử lại sau.
                </motion.div>
              )}
            </form>
          </div>

          <div className="lg:w-1/2 bg-emerald-dark p-12 lg:p-20 text-white flex flex-col justify-center">
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-gold">Thông tin liên hệ</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Hotline 24/7</div>
                      <div className="text-xl font-bold">1900 2323 89</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Email hỗ trợ</div>
                      <div className="text-xl font-bold">info@vinhomes.vn</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-white/60 text-xs uppercase tracking-widest">Văn phòng sàn</div>
                      <div className="text-xl font-bold">Tòa nhà Vincom Center, Q.1, TP.HCM</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/10">
                <h4 className="font-bold mb-4">Theo dõi chúng tôi</h4>
                <div className="flex gap-4">
                  {['FB', 'IG', 'YT', 'LI'].map(social => (
                    <div key={social} className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
                      {social}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-emerald-dark font-bold">V</div>
              <span className="font-serif text-xl font-bold tracking-wider">VINHOMES GREEN PARADISE</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Dự án khu đô thị lấn biển Cần Giờ là tâm huyết của Tập đoàn Vingroup, kiến tạo một không gian sống đẳng cấp, bền vững và hòa hợp với thiên nhiên.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gold uppercase tracking-widest text-sm">Liên kết nhanh</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Về Vinhomes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tin tức dự án</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tuyển dụng</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gold uppercase tracking-widest text-sm">Pháp lý</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Quy hoạch 1/500</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Giấy phép xây dựng</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hợp đồng mẫu</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Vinhomes Green Paradise Cần Giờ. All rights reserved.</p>
          <p>Thiết kế bởi AIS Build</p>
        </div>
      </div>
    </footer>
  );
};

const Location = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="location" className="py-24 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-[600px]">
              {/* Map Placeholder */}
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <img 
                  src="https://picsum.photos/seed/can-gio-map/1200/800" 
                  alt="Vị trí Vinhomes Cần Giờ" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-emerald-dark/10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gold animate-ping rounded-full opacity-75"></div>
                    <div className="relative bg-gold p-3 rounded-full shadow-lg">
                      <MapPin className="text-white" size={32} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Vị trí chiến lược</span>
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-dark font-bold mb-8">Tâm điểm kết nối <br /> Thành phố biển tương lai</h2>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Tọa lạc tại vị trí "vàng" của huyện Cần Giờ, dự án sở hữu lợi thế độc tôn với 13km đường bờ biển. Đây là điểm giao thoa giữa hệ sinh thái rừng ngập mặn được UNESCO công nhận và sự phát triển năng động của TP.HCM.
            </p>

            <div className="space-y-8">
              {[
                { time: "45 phút", label: "Đến Trung tâm Quận 1", desc: "Thông qua cầu Cần Giờ (sắp khởi công)." },
                { time: "30 phút", label: "Đến Khu đô thị Phú Mỹ Hưng", desc: "Dễ dàng di chuyển qua trục đường Rừng Sác." },
                { time: "60 phút", label: "Đến Sân bay Long Thành", desc: "Kết nối nhanh chóng qua cao tốc Bến Lức - Long Thành." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="text-gold font-serif text-2xl font-bold whitespace-nowrap">{item.time}</div>
                  <div className="h-12 w-[1px] bg-gray-200 mt-1"></div>
                  <div>
                    <h4 className="font-bold text-emerald-dark">{item.label}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-12 bg-transparent border-2 border-emerald-dark text-emerald-dark px-8 py-3 rounded-full font-bold hover:bg-emerald-dark hover:text-white transition-all">
              TÌM ĐƯỜNG ĐI TRÊN GOOGLE MAPS
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <Location />
        <Amenities />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
