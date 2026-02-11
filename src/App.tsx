import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, MessageCircle, Zap, Package, CreditCard, ArrowRight, Check, Star, Phone } from 'lucide-react';
import Background3D from './Background3D';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const features = [
  { icon: MessageCircle, title: 'قائمة واتساب', desc: 'أرسل قائمة منتجاتك للعملاء مباشرة' },
  { icon: Package, title: 'إدارة المخزون', desc: 'تتبع المنتجات والكميات بسهولة' },
  { icon: CreditCard, title: 'دفع إلكتروني', desc: 'استقبل payments عبر Stripe' },
  { icon: Phone, title: 'جوميا', desc: 'إدارة طلبات Jumia في مكان واحد' },
];

export default function WhatshopApp() {
  const [phone, setPhone] = useState('');

  const startDemo = () => {
    if (phone.length >= 10) {
      alert(`سجلنا رقمك: ${phone} - سنرسل لك رابط المتجر قريباً!`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-whatsapp-400 to-whatsapp-600 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Whatshop</span>
          </motion.div>
          <nav className="hidden md:flex items-center gap-8">
            {['المميزات', 'الأسعار', 'تجربة'].map((item, i) => (
              <motion.a
                key={item}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
          <motion.button
            className="px-6 py-2 rounded-full bg-gradient-to-r from-whatsapp-400 to-whatsapp-500 font-medium text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ابدأ مجاناً
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-whatsapp-500/10 border border-whatsapp-500/30 text-whatsapp-400 text-sm mb-8"
              whileHover={{ scale: 1.05 }}
            >
              <Zap className="w-4 h-4" />
              أسهل طريقة لبيع على واتساب
            </motion.span>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              متجرك على
              <br />
              <span className="gradient-text">واتساب وجوميا</span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
              أنشئ متجرك في دقائق، أدر منتجاتك، واستقبل طلباتك من واتساب وجوميا في مكان واحد
            </p>
          </motion.div>

          {/* Demo Signup */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl p-8 max-w-xl mx-auto"
          >
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">+212</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="رقم الهاتف"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-20 text-white placeholder-gray-500 focus:outline-none focus:border-whatsapp-400 transition-all text-lg text-right"
                />
              </div>
              <motion.button
                onClick={startDemo}
                disabled={phone.length < 10}
                className="px-8 rounded-2xl bg-gradient-to-r from-whatsapp-400 to-whatsapp-500 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                ابدأ
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              🚀 مجاني تماماً للتجربة • لا بطاقة ائتمان مطلوبة
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="mt-32 grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="glass-card rounded-2xl p-6 text-center"
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-whatsapp-400 to-whatsapp-600 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Pricing */}
          <motion.div
            className="mt-32 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <h2 className="text-4xl font-bold mb-12">أسعار بسيطة</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'مجاني', price: '0', features: ['حتى 20 منتج', 'قائمة واتساب', 'عمولة 5%'] },
                { name: 'محترف', price: '149', popular: true, features: ['منتجات غير محدودة', 'جوميا تكامل', 'عمولة 2%', 'API وصول'] },
                { name: 'شركة', price: '399', features: ['كل شيء في محترف', 'موظفين متعددين', 'دعم مخصص', 'عمولة 1%'] },
              ].map((plan, i) => (
                <motion.div
                  key={plan.name}
                  className={`glass-card rounded-2xl p-8 text-center ${plan.popular ? 'border-whatsapp-400/50' : ''}`}
                  whileHover={{ y: -10 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                >
                  {plan.popular && (
                    <div className="bg-gradient-to-r from-whatsapp-400 to-whatsapp-500 text-xs px-3 py-1 rounded-full inline-block mb-4">
                      الأكثر شعبية
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-6">
                    <span className="text-2xl">DH</span> {plan.price}
                    <span className="text-sm text-gray-500 font-normal">/شهر</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center justify-center gap-2 text-sm text-gray-400">
                        <Check className="w-4 h-4 text-whatsapp-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <motion.button
                    className={`w-full py-3 rounded-xl font-medium ${
                      plan.popular
                        ? 'bg-gradient-to-r from-whatsapp-400 to-whatsapp-500'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    اختر الخطة
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-whatsapp-400" />
            <span className="font-semibold">Whatshop</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 صُنع بـ ❤️ في المغرب</p>
        </div>
      </footer>
    </div>
  );
}
