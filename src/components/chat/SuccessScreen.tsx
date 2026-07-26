import React from 'react';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { CheckCircle2, MessageCircle, RefreshCw, MapPin, Home, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';

interface SuccessScreenProps {
  name: string;
  location: string;
  propertyType: string;
  budget: string;
  tenantType: string;
  furnishing: string;
  moveInDate: string;
  phone: string;
  requirements: string;
  onReset: () => void;
}

export function SuccessScreen({ 
  name, 
  location, 
  propertyType, 
  budget, 
  tenantType,
  furnishing,
  moveInDate,
  phone,
  requirements,
  onReset 
}: SuccessScreenProps) {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  
  const rawMessage = `Hi, I'm ${name} and I submitted my rental requirement on TenanTowner:
📍 Location: ${location}
🏠 Property Type: ${propertyType}
💰 Budget: ${budget}
👨👩👧 Tenant Type: ${tenantType}
🛋️ Furnishing: ${furnishing}
📅 Move-in: ${moveInDate}
📞 Phone: ${phone}
📝 Additional Requirements: ${requirements || "None"}`;

  const prefilledMessage = encodeURIComponent(rawMessage);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center justify-center flex-1 py-2 sm:py-6"
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
        className="w-16 h-16 sm:w-20 sm:h-20 bg-success-50 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-success-100"
      >
        <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success-500" strokeWidth={2.5} />
      </motion.div>
      
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl sm:text-2xl font-semibold text-neutral-900 text-center mb-2 tracking-tight px-2"
      >
        Thanks {name || 'there'}, TenanTowner has received your requirements!
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-neutral-500 text-center mb-6 sm:mb-8 max-w-sm text-[14px] sm:text-[15px] leading-relaxed px-4"
      >
        Our expert team will review them and get back to you with the best options shortly.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-sm"
      >
        <Card className="mb-6 sm:mb-8 bg-white shadow-md border-neutral-100 rounded-2xl overflow-hidden">
          <CardContent className="p-4 sm:p-5 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3 sm:gap-4 text-sm">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <MapPin size={16} className="sm:w-[18px] sm:h-[18px]" />
              </div>
              <div>
                <p className="text-neutral-400 text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold mb-0.5">Location</p>
                <p className="text-neutral-900 font-medium text-[14px] sm:text-[15px]">{location || 'Not specified'}</p>
              </div>
            </div>
            <div className="h-px w-full bg-neutral-100"></div>
            <div className="flex items-center gap-3 sm:gap-4 text-sm">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <Home size={16} className="sm:w-[18px] sm:h-[18px]" />
              </div>
              <div>
                <p className="text-neutral-400 text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold mb-0.5">Property Type</p>
                <p className="text-neutral-900 font-medium text-[14px] sm:text-[15px]">{propertyType || 'Not specified'}</p>
              </div>
            </div>
            <div className="h-px w-full bg-neutral-100"></div>
            <div className="flex items-center gap-3 sm:gap-4 text-sm">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <IndianRupee size={16} className="sm:w-[18px] sm:h-[18px]" />
              </div>
              <div>
                <p className="text-neutral-400 text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold mb-0.5">Budget</p>
                <p className="text-neutral-900 font-medium text-[14px] sm:text-[15px]">{budget || 'Not specified'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-sm space-y-3 px-2 sm:px-0"
      >
        <Button 
          variant="primary" 
          className="w-full bg-[#25D366] hover:bg-[#128C7E] border-[#25D366] text-white flex items-center justify-center gap-2.5 h-12 sm:h-14 rounded-2xl text-[14px] sm:text-[15px] font-medium shadow-md shadow-[#25D366]/20 transition-all duration-200"
          onClick={() => window.open(whatsappUrl, '_blank')}
        >
          <MessageCircle size={20} className="sm:w-[22px] sm:h-[22px] fill-white/20" />
          Chat on WhatsApp
        </Button>
        <Button 
          variant="ghost" 
          className="w-full flex items-center justify-center gap-2 h-12 sm:h-14 rounded-2xl text-[14px] text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          onClick={onReset}
        >
          <RefreshCw size={16} />
          Submit another requirement
        </Button>
      </motion.div>
    </motion.div>
  );
}
