import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, MessageCircle, Instagram, Phone, CheckCircle, AlertCircle } from 'lucide-react';

// Telegram Bot Configuration
// Replace these with your actual bot token and chat ID
const BOT_TOKEN = '8089983633:AAFqvcYKBYMzVhNW23lx4MGY3T-QhPPXZ8g';
const CHAT_ID = '-1003763722221';
const BOT_TOKEN_PLACEHOLDER = 'YOUR_BOT_TOKEN_HERE';
const CHAT_ID_PLACEHOLDER = 'YOUR_CHAT_ID_HERE';
const UZ_PHONE_REGEX = /^\+998 \(\d{2}\)-\d{3}-\d{2}-\d{2}$/;

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', phone: '+998 ', question: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const formatUzPhone = (value: string) => {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('998')) {
      digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);

    const part1 = digits.slice(0, 2);
    const part2 = digits.slice(2, 5);
    const part3 = digits.slice(5, 7);
    const part4 = digits.slice(7, 9);

    let formatted = '+998 ';
    if (part1) {
      formatted += `(${part1}`;
    }
    if (part1.length === 2) {
      formatted += ')';
    }
    if (part2) {
      formatted += `-${part2}`;
    }
    if (part3) {
      formatted += `-${part3}`;
    }
    if (part4) {
      formatted += `-${part4}`;
    }
    return formatted;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      setFormData((prev) => ({ ...prev, phone: formatUzPhone(value) }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendToTelegram = async (name: string, phone: string, question: string) => {
    const message = `
📞 <b>${t('contact.telegram.title')}</b>

👤 <b>${t('contact.telegram.name')}:</b> ${name}
📱 <b>${t('contact.telegram.phone')}:</b> ${phone}
❓ <b>${t('contact.form.question')}:</b> ${question || '-'}

🕐 <b>${t('contact.telegram.date')}:</b> ${new Date().toLocaleString()}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'HTML',
        }),
      });

      return response.ok;
    } catch (error) {
      console.error('Telegram API error:', error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !UZ_PHONE_REGEX.test(formData.phone)) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    const isTelegramConfigured =
      !BOT_TOKEN.includes(BOT_TOKEN_PLACEHOLDER) &&
      !CHAT_ID.includes(CHAT_ID_PLACEHOLDER);

    // Check if bot token and chat ID are configured
    if (!isTelegramConfigured) {
      // Demo mode - simulate success
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', phone: '+998 ', question: '' });
    } else {
      const success = await sendToTelegram(formData.name, formData.phone, formData.question);
      setSubmitStatus(success ? 'success' : 'error');
      if (success) {
        setFormData({ name: '', phone: '+998 ', question: '' });
      }
    }

    setIsSubmitting(false);
  };

  const socialLinks = [
    {
      id: 'telegram',
      name: t('contact.social.telegram'),
      icon: <MessageCircle size={24} />,
      href: 'https://t.me/kukmarajizzax',
      color: 'hover:bg-red-200 hover:text-red-900',
    },
    {
      id: 'instagram',
      name: t('contact.social.instagram'),
      icon: <Instagram size={24} />,
      href: 'https://instagram.com/kukmara_jizzax_01',
      color: 'hover:bg-red-200 hover:text-red-900',
    },
  ];
  const phoneNumbers = ['+998 90 264 50 05', '+998 94 570 44 11'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-rose-50">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-300 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-red-900 font-display tracking-wide mb-4">
              {t('contact.title')}
            </h2>
            <p className="text-red-700 text-lg">{t('contact.subtitle')}</p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-px bg-red-400 mx-auto mt-6"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Social Links */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="flex flex-col gap-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-4 p-6 bg-white border border-red-200 rounded-2xl text-red-800 transition-all duration-300 ${social.color}`}
                >
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    {social.icon}
                  </div>
                  <span className="text-lg font-medium">{social.name}</span>
                </motion.a>
              ))}

              {/* Phones */}
              {phoneNumbers.map((phone) => (
                <motion.a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-4 p-6 bg-white border border-red-200 rounded-2xl text-red-800 transition-all duration-300 hover:bg-red-200 hover:text-red-900"
                >
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div className="text-lg font-medium leading-tight">{phone}</div>
                </motion.a>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="bg-white border-red-200">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-semibold text-red-900 mb-6 font-display">
                    {t('contact.form.title')}
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name Input */}
                    <div>
                      <label className="block text-red-700 text-sm mb-2">
                        {t('contact.form.name')}
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={t('contact.form.name')}
                        required
                        className="bg-red-50 border-red-200 text-red-900 placeholder:text-red-400 focus:border-red-400 focus:ring-red-200 h-12"
                      />
                    </div>

                    {/* Phone Input */}
                    <div>
                      <label className="block text-red-700 text-sm mb-2">
                        {t('contact.form.phone')}
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+998 (XX)-XXX-XX-XX"
                        inputMode="numeric"
                        maxLength={19}
                        pattern="^\+998 \(\d{2}\)-\d{3}-\d{2}-\d{2}$"
                        required
                        className="bg-red-50 border-red-200 text-red-900 placeholder:text-red-400 focus:border-red-400 focus:ring-red-200 h-12"
                      />
                    </div>

                    <div>
                      <label className="block text-red-700 text-sm mb-2">
                        {t('contact.form.question')}
                      </label>
                      <Textarea
                        name="question"
                        value={formData.question}
                        onChange={handleInputChange}
                        placeholder={t('contact.form.questionPlaceholder')}
                        rows={4}
                        className="bg-red-50 border-red-200 text-red-900 placeholder:text-red-400 focus:border-red-400 focus:ring-red-200 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-red-600 text-white hover:bg-red-700 font-medium rounded-full transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          {t('contact.form.submit')}
                          <Send size={18} className="ml-2" />
                        </>
                      )}
                    </Button>

                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-red-600 text-sm"
                      >
                        <CheckCircle size={16} />
                        {t('contact.form.success')}
                      </motion.div>
                    )}

                    {submitStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-red-400 text-sm"
                      >
                        <AlertCircle size={16} />
                        {t('contact.form.error')}
                      </motion.div>
                    )}
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
