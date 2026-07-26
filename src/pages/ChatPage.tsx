import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChatContainer } from '../components/chat/ChatContainer';
import { ChatBubble } from '../components/chat/ChatBubble';
import { QuickReplyButtons } from '../components/chat/QuickReplyButtons';
import { ProgressBar } from '../components/chat/ProgressBar';
import { TypingIndicator } from '../components/chat/TypingIndicator';
import { ChatInput } from '../components/chat/ChatInput';
import { SuccessScreen } from '../components/chat/SuccessScreen';
import { useChatEngine } from '../hooks/useChatEngine';
import { conversationScript } from '../lib/conversationScript';
import { createLead } from '../lib/leads';
import { Lead } from '../types/lead';
import { Spinner } from '../components/ui/Spinner';
import { Button } from '../components/ui/Button';

export default function ChatPage() {
  const {
    currentStep,
    totalSteps,
    history,
    answers,
    isComplete,
    isTyping,
    currentStepDef,
    submitAnswer,
    reset
  } = useChatEngine(conversationScript);

  const [searchParams] = useSearchParams();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const hasSubmitted = useRef(false);

  const handleSubmitLead = async () => {
    setSubmitStatus('loading');
    setErrorMessage('');
    try {
      const source = searchParams.get('source') || searchParams.get('utm_source') || 'meta_ad';
      
      const leadData: Omit<Lead, 'id' | 'createdAt' | 'status'> = {
        name: answers.name || '',
        phone: answers.phone || '',
        location: answers.location || '',
        propertyType: answers.propertyType || '',
        budget: answers.budget || '',
        tenantType: answers.tenantType || '',
        furnishing: answers.furnishing || '',
        moveInDate: answers.moveInDate || '',
        requirements: answers.requirements || '',
        source: source,
      };

      await createLead(leadData);
      setSubmitStatus('success');
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || 'An unexpected error occurred.');
      setSubmitStatus('error');
    }
  };

  useEffect(() => {
    if (isComplete && !isTyping && submitStatus === 'idle' && !hasSubmitted.current) {
      hasSubmitted.current = true;
      handleSubmitLead();
    }
  }, [isComplete, isTyping, submitStatus]);

  const renderFooter = () => {
    if (isComplete) return null;
    if (currentStepDef?.inputType === 'text') {
      return <ChatInput onSubmit={submitAnswer} disabled={isTyping} placeholder={currentStepDef.placeholder} />;
    }
    return null;
  };

  const handleReset = () => {
    setSubmitStatus('idle');
    hasSubmitted.current = false;
    reset();
  };

  if (submitStatus === 'success') {
    return (
      <div className="min-h-[100dvh] bg-[#f2f4f7] sm:py-10 flex justify-center items-center font-sans">
        <ChatContainer isSuccessState={true}>
          <SuccessScreen
            name={answers.name || ''}
            location={answers.location || ''}
            propertyType={answers.propertyType || ''}
            budget={answers.budget || ''}
            tenantType={answers.tenantType || ''}
            furnishing={answers.furnishing || ''}
            moveInDate={answers.moveInDate || ''}
            phone={answers.phone || ''}
            requirements={answers.requirements || ''}
            onReset={handleReset}
          />
        </ChatContainer>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#f2f4f7] sm:py-10 flex justify-center items-center font-sans">
      <ChatContainer
        headerContent={<ProgressBar currentStep={Math.min(currentStep, totalSteps)} totalSteps={totalSteps} />}
        footerContent={renderFooter()}
        showTagline={currentStep === 1}
      >
        <div className="flex flex-col justify-end w-full">
          {history.map((msg) => (
            <ChatBubble 
              key={msg.id}
              variant={msg.variant} 
              message={msg.message} 
              time={msg.time}
            />
          ))}
          
          {isTyping && (
            <div className="mb-4">
              <TypingIndicator />
            </div>
          )}
          
          {!isTyping && !isComplete && currentStepDef?.options && currentStepDef.options.length > 0 && (
            <QuickReplyButtons 
              options={currentStepDef.options} 
              onSelect={submitAnswer} 
            />
          )}

          {isComplete && !isTyping && (
            <div className="mt-4 flex justify-center w-full">
              {submitStatus === 'loading' && (
                <div className="flex flex-col items-center justify-center p-6 bg-white rounded-[24px] shadow-sm border border-neutral-100 max-w-xs mx-auto">
                  <Spinner size="lg" className="mb-4 text-primary-500" />
                  <p className="text-[15px] font-medium text-neutral-600">Submitting your details...</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-error-50 text-error-800 rounded-[24px] p-6 w-full max-w-sm border border-error-100 shadow-sm text-center mx-auto">
                  <p className="font-semibold text-error-900 text-[16px]">Failed to submit lead.</p>
                  {errorMessage && <p className="text-[14px] mt-1.5 mb-4 opacity-90">{errorMessage}</p>}
                  <Button variant="primary" className="bg-error-600 hover:bg-error-700 w-full rounded-2xl h-12" onClick={handleSubmitLead}>
                    Try Again
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </ChatContainer>
    </div>
  );
}
